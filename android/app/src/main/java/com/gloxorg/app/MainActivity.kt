package com.gloxorg.app

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.DownloadManager
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.CancellationSignal
import android.os.Environment
import android.app.NotificationManager
import android.app.AlertDialog
import android.provider.Settings
import android.speech.tts.TextToSpeech
import android.speech.tts.UtteranceProgressListener
import java.util.Locale
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.webkit.CookieManager
import android.webkit.GeolocationPermissions
import android.webkit.JavascriptInterface
import android.webkit.PermissionRequest
import android.webkit.RenderProcessGoneDetail
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.window.OnBackInvokedDispatcher
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialManagerCallback
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.GetCredentialResponse
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import java.util.concurrent.Executor
import java.lang.ref.WeakReference
import com.google.firebase.messaging.FirebaseMessaging

/**
 * GLOXORG — native uygulama (üretim).
 *
 * ⭐ SARI PERDE ÇÖZÜMÜ (asıl sebep buydu): Telefon arka planda WebView'in render sürecini öldürünce
 *    (sabah açınca bomboş sarı ekranın gerçek sebebi), onRenderProcessGone devreye girer → ölü
 *    WebView'i atar, YENİSİNİ kurar, sayfayı yeniden yükler → kullanıcı bomboş ekran görmez. Bu,
 *    TWA'nın (eski Play sürümü) YAPAMADIĞI şey; native kabuk yapar. Ayrıca uzun süre arka planda
 *    kalıp dönünce de tazeler.
 *
 * ⭐ MARKALI AÇILIŞ: WebView daha hiç boyanmadan önce bile (ve yeniden kurulurken) altın zemin +
 *    GLOXORG logosu + dönen halka gösterilir (native görünüm, her zaman boyanır) → sayfa gelene
 *    kadar bomboş ekran OLMAZ, düzgün bir "yükleniyor" görünür.
 */
class MainActivity : Activity() {

    private var kok: FrameLayout? = null
    private var ortu: View? = null
    private var web: WebView? = null
    private var dosyaCallback: ValueCallback<Array<Uri>>? = null
    // Kamerayla çekilen fotoğraf/videonun yazılacağı dosya (kamera bitince sayfaya bu verilir)
    private var kameraCikti: Uri? = null
    private var bekleyenKameraVideo = false
    private var bekleyenIzinIstegi: PermissionRequest? = null
    private var bekleyenKonum: Pair<String?, GeolocationPermissions.Callback?>? = null
    // Google girişi Chrome'dan dönünce sayfaya verilecek komut (sayfa henüz hazır değilse burada bekler)
    private var bekleyenGirisJs: String? = null
    private var sayfaHazir = false
    // Ana sayfa yüklenemezse (internet o an yok) hata sayfası GÖSTERİLMEZ; logolu ekran kalır, kendiliğinden tekrar denenir
    private var sayfaHatali = false
    // Chrome penceresinde Google girişi açıkken true: pencere anahtar vermeden kapanırsa (çarpı) sayfaya "vazgeçildi" denir
    private var chromeGirisBekliyor = false
    private var hataSayisi = 0
    // GLOXOO SESİ (telefonun kendi ses motoru): WebView'de tarayıcının ses motoru (speechSynthesis) YOK → Gloxoo telefonda
    //   konuşamıyor, balon ortada takılı kalıyordu. Sayfa, köprü üzerinden telefonun Türkçe sesiyle konuşur.
    private var tts: TextToSpeech? = null
    @Volatile private var ttsHazir = false

    private val BASLANGIC_URL = "https://gloxorg.com"
    private val DOSYA_SEC = 1001
    private val IZIN_KAMERA_MIC = 2001
    private val IZIN_KONUM = 2002
    private val IZIN_BILDIRIM = 2003
    private val IZIN_KAMERA_CEK = 2004
    private val ALTIN = 0xFFF2DF9F.toInt()
    // Firebase projesinin (glamworld2) Google "Web client ID"si — telefondan alınan Google anahtarı bu kimlik için üretilir
    private val WEB_CLIENT_ID = "656498925104-45kvtat6gar0b57ei9jbs88c4oplrv6v.apps.googleusercontent.com"

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // Kök: altta WebView, üstte markalı açılış örtüsü
        val root = FrameLayout(this)
        root.setBackgroundColor(ALTIN)
        setContentView(root, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        kok = root
        ortu = acilisOrtusuYap()
        yeniWebViewKur()
        root.addView(ortu) // örtü en üstte kalsın
        kenarBosluklariniAyarla(root)
        sesMotorunuKur()
        // GERİ TUŞU (Android 13+): Android 16'yı hedefleyen uygulamalarda eski onBackPressed ÇAĞRILMAZ → yeni yöntemle kaydedilir.
        if (Build.VERSION.SDK_INT >= 33) {
            onBackInvokedDispatcher.registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT) { geriBas() }
        }
        cubuklariAyarla()
        girisDonusu(intent) // uygulama kapalıyken Chrome'dan anahtarla açıldıysa
        aramaGirisi(intent) // telefon çalan arama bildiriminden açıldıysa
        aktif = WeakReference(this)
        bildirimAnahtariAl()
    }

    // ===== BİLDİRİMLER =====
    // Telefonun bildirim anahtarını (FCM token) al → siteye ver (site giriş yapan kullanıcıya kaydeder:
    // kullanicilar/{uid}.fcmTokens — sunucu bildirimleri buraya yollar).
    private fun bildirimAnahtariAl() {
        try {
            FirebaseMessaging.getInstance().token.addOnSuccessListener { tok ->
                if (tok != null) { GloxMesajServisi.tokenSakla(this, tok); sayfayaTokenVer(tok) }
            }
        } catch (e: Exception) {}
    }

    private fun sayfayaTokenVer(tok: String) {
        if (!Regex("^[A-Za-z0-9_:\\-]+$").matches(tok)) return
        val js = "(function f(n){if(window.gloxNativeFcm){window.gloxNativeFcm('" + tok + "')}else if(n>0){setTimeout(function(){f(n-1)},1000)}})(90);"
        try { if (sayfaHazir) web?.evaluateJavascript(js, null) } catch (e: Exception) {}
    }

    // Android 13+ : bildirim izni (bir kez sorulur; reddedilirse ayarlardan açılabilir)
    private fun bildirimIzniSor(zorla: Boolean) {
        if (Build.VERSION.SDK_INT < 33) return
        try {
            if (checkSelfPermission("android.permission.POST_NOTIFICATIONS") == PackageManager.PERMISSION_GRANTED) return
            val tercih = getSharedPreferences("glox", MODE_PRIVATE)
            if (!zorla && tercih.getBoolean("bildirimSoruldu", false)) return
            tercih.edit().putBoolean("bildirimSoruldu", true).apply()
            requestPermissions(arrayOf("android.permission.POST_NOTIFICATIONS"), IZIN_BILDIRIM)
        } catch (e: Exception) {}
    }

    /**
     * 📞 TAM EKRAN ARAMA İZNİ (Android 14+): bu izin yoksa uygulama kapalıyken gelen arama sadece ZİL çalar, ekran KARANLIK
     * kalır, arama yalnızca bildirim listesinde görünür (kullanıcı şikâyeti B445). İzin yoksa BİR KEZ Türkçe açıklayıp
     * telefonun ilgili ayar sayfasını açarız. Bildirim izni henüz yoksa önce o sorulur (bu beklenir).
     */
    private fun tamEkranIzniSor() {
        if (Build.VERSION.SDK_INT < 34 || isFinishing) return
        try {
            val nm = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            if (!nm.areNotificationsEnabled() || nm.canUseFullScreenIntent()) return
            // ESKİDEN ömür boyu BİR KEZ soruluyordu → "Sonra" denince bir daha hiç sorulmuyor, kilitte arama ekranı hiç açılmıyordu
            // (kullanıcı 8 Kas: "telefon kapalıyken zil geliyor ama ekran siyah, açamıyorum"). Artık izin yoksa 3 günde bir sorulur.
            val tercih = getSharedPreferences("glox", MODE_PRIVATE)
            val son = tercih.getLong("tamEkranSonSoru", 0L)
            if (System.currentTimeMillis() - son < 3L * 24 * 3600 * 1000) return
            tercih.edit().putLong("tamEkranSonSoru", System.currentTimeMillis()).apply()
            AlertDialog.Builder(this, AlertDialog.THEME_DEVICE_DEFAULT_LIGHT)
                .setTitle("📞 Aramalar ekrana gelsin")
                .setMessage("Biri seni GLOXORG'dan aradığında, telefon kilitliyken de arama WhatsApp gibi TAM EKRAN açılsın diye bir izin gerekiyor.\n\nAçılan sayfada GLOXORG'un yanındaki düğmeyi AÇ, sonra geri dön.")
                .setPositiveButton("İzin ver") { _, _ -> tamEkranAyariniAc() }
                .setNegativeButton("Sonra", null)
                .show()
        } catch (e: Exception) {}
    }

    /** Telefonun "tam ekran bildirim" ayar sayfasını aç (yoksa uygulamanın bildirim ayarları). */
    private fun tamEkranAyariniAc() {
        try {
            if (Build.VERSION.SDK_INT >= 34) startActivity(Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, Uri.parse("package:$packageName")))
            else startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName))
        } catch (e: Exception) {
            try { startActivity(Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, packageName)) } catch (x: Exception) {}
        }
    }

    /**
     * TAM EKRAN (eski Play uygulaması gibi, B432): üstteki saat/pil çubuğu ve alttaki Android düğme şeridi GİZLİ.
     * Kenardan kaydırınca geçici görünür, sonra kaybolur. Sayfa kamera deliğinin olduğu kısma kadar uzanır (eskisi gibi).
     */
    private fun cubuklariAyarla() {
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                window.attributes = window.attributes.apply {
                    layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS
                }
            } else if (Build.VERSION.SDK_INT >= 28) {
                @Suppress("DEPRECATION")
                window.attributes = window.attributes.apply {
                    layoutInDisplayCutoutMode = android.view.WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
                }
            }
            if (Build.VERSION.SDK_INT >= 30) {
                window.insetsController?.let { c ->
                    c.hide(WindowInsets.Type.systemBars())
                    c.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
                }
            } else {
                @Suppress("DEPRECATION")
                window.decorView.systemUiVisibility = (View.SYSTEM_UI_FLAG_FULLSCREEN or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY)
            }
        } catch (e: Exception) {}
    }

    /**
     * KLAVYE BOŞLUĞU (Android 11+): uygulama tam ekran ve kenardan kenara çizilir; klavye açılınca sayfa klavyenin
     * ÜSTÜNDE biter (yazı kutusu klavyenin altında kalmaz). Kök zemini ALTIN.
     */
    private fun kenarBosluklariniAyarla(root: FrameLayout) {
        if (Build.VERSION.SDK_INT < 30) return // eski sürümlerde sistem (adjustResize) zaten hallediyor
        try {
            window.setDecorFitsSystemWindows(false)
            root.setOnApplyWindowInsetsListener { v, ins ->
                // Çubuklar gizli (tam ekran) → üstte boşluk yok; sadece klavye açılınca alttan klavye kadar boşluk
                val klavye = ins.getInsets(WindowInsets.Type.ime())
                v.setPadding(0, 0, 0, klavye.bottom)
                WindowInsets.CONSUMED
            }
        } catch (e: Exception) {}
    }

    // Klavye/pencere/izin ekranından dönünce şerit tekrar görünür olabilir → yeniden gizle
    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) cubuklariAyarla()
    }

    // Chrome'daki Google girişinden dönüş (gloxorg://giris?t=ANAHTAR veya ?iptal=1)
    override fun onNewIntent(intent: Intent?) {
        super.onNewIntent(intent)
        if (intent != null) setIntent(intent)
        girisDonusu(intent)
        aramaGirisi(intent)
        // gloxorg://geri (Dokumentem'den dönüş): singleTask ile üstteki tarayıcı penceresi zaten kapandı; sayfaya DOKUNMA
        if (intent?.data?.scheme == "gloxorg" && intent.data?.host == "geri") intent.data = null
    }

    // ===== 📞 TELEFONUN KENDİ ZİL SESİ =====
    private var zil: android.media.Ringtone? = null
    private val zilSusturucu = Runnable { telefonZiliDurdur() }

    private fun telefonZiliBaslat() {
        try {
            kok?.removeCallbacks(zilSusturucu)
            kok?.postDelayed(zilSusturucu, 45000) // güvenlik: en çok 45 sn
            if (zil?.isPlaying == true) return
            val adres = android.media.RingtoneManager.getActualDefaultRingtoneUri(this, android.media.RingtoneManager.TYPE_RINGTONE)
                ?: android.media.RingtoneManager.getDefaultUri(android.media.RingtoneManager.TYPE_RINGTONE)
            val z = android.media.RingtoneManager.getRingtone(this, adres) ?: return
            z.audioAttributes = android.media.AudioAttributes.Builder()
                .setUsage(android.media.AudioAttributes.USAGE_NOTIFICATION_RINGTONE)
                .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION).build()
            if (Build.VERSION.SDK_INT >= 28) z.isLooping = true
            z.play()
            zil = z
            val ses = getSystemService(Context.AUDIO_SERVICE) as android.media.AudioManager
            if (ses.ringerMode != android.media.AudioManager.RINGER_MODE_SILENT) {
                val desen = longArrayOf(0, 800, 600, 800, 600)
                @Suppress("DEPRECATION")
                val v = getSystemService(Context.VIBRATOR_SERVICE) as android.os.Vibrator
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(android.os.VibrationEffect.createWaveform(desen, 0)) else eskiTitresim(v, desen)
            }
        } catch (e: Exception) {}
    }

    @Suppress("DEPRECATION")
    private fun eskiTitresim(v: android.os.Vibrator, desen: LongArray) { v.vibrate(desen, 0) }

    private fun telefonZiliDurdur() {
        try { kok?.removeCallbacks(zilSusturucu) } catch (e: Exception) {}
        try { zil?.stop() } catch (e: Exception) {}
        zil = null
        try { (getSystemService(Context.VIBRATOR_SERVICE) as android.os.Vibrator).cancel() } catch (e: Exception) {}
    }

    // ===== 📞 ARAMA ZİLİNDEN AÇILIŞ =====
    // Kilitli telefonda arama için açıldıysak uygulama KİLİDİN ÜSTÜNDE görünür; arama bitince kilidin arkasına çekilir
    // (kilit açılmadan uygulamanın geri kalanı kullanılamasın).
    private var bekleyenAramaJs: String? = null
    private var kilitUstunde = false
    private var aramaGoruldu = false
    private var reddetIcinAcildi = false // bildirimdeki "Reddet" ile açıldıysa iş bitince arkaya çekil

    private fun aramaGirisi(intent: Intent?) {
        val id = intent?.getStringExtra(AramaZili.EK_ARAMA) ?: return
        val cevapla = intent.getStringExtra(AramaZili.EK_CEVAPLA)
        val reddet = intent.getStringExtra(AramaZili.EK_REDDET)
        intent.removeExtra(AramaZili.EK_ARAMA); intent.removeExtra(AramaZili.EK_CEVAPLA); intent.removeExtra(AramaZili.EK_REDDET) // ikinci kez işlenmesin
        // 📵 REDDET: zil hemen susar; kilit üstünde GÖSTERİLMEZ. Sayfa aramayı "red" yapınca (reddetBitti) uygulama arkaya çekilir.
        if (reddet != null) {
            AramaZili.kapat(this, null)
            telefonZiliDurdur()
            if (!Regex("^[A-Za-z0-9_-]+$").matches(reddet)) return
            reddetIcinAcildi = true
            kok?.postDelayed({ if (reddetIcinAcildi) { reddetIcinAcildi = false; try { moveTaskToBack(true) } catch (e: Exception) {} } }, 25000) // güvenlik
            val js = "(function f(n){if(window.gloxAramaReddet){window.gloxAramaReddet('" + reddet + "')}else if(n>0){setTimeout(function(){f(n-1)},500)}})(60);"
            val w = web
            if (w != null && sayfaHazir) w.evaluateJavascript(js, null) else bekleyenAramaJs = js
            return
        }
        AramaZili.kapat(this, null) // bildirim zili susar; sayfa yüklenene kadar telefon zili BURADAN devam eder
        kilitUstundeGoster(true)
        aramaGoruldu = false
        if (cevapla == null) {
            telefonZiliBaslat()
            // Sayfa 15 sn içinde arama ekranını göstermezse (arama bitmiş) zil sussun
            kok?.postDelayed({ if (!aramaGoruldu) telefonZiliDurdur() }, 15000)
        }
        // Sayfa arama ekranını hiç göstermezse (arama o arada bitmiş) 40 sn sonra kilidin arkasına çekil
        kok?.postDelayed({ if (!aramaGoruldu) kilitUstundeGoster(false) }, 40000)
        if (cevapla != null && Regex("^[A-Za-z0-9_-]+$").matches(cevapla)) {
            val js = "(function f(n){if(window.gloxAramaCevapla){window.gloxAramaCevapla('" + cevapla + "')}else if(n>0){setTimeout(function(){f(n-1)},500)}})(120);"
            val w = web
            if (w != null && sayfaHazir) w.evaluateJavascript(js, null) else bekleyenAramaJs = js
        }
    }

    private fun kilitUstundeGoster(acik: Boolean) {
        if (kilitUstunde == acik) return
        kilitUstunde = acik
        try {
            if (Build.VERSION.SDK_INT >= 27) {
                setShowWhenLocked(acik)
                setTurnScreenOn(acik)
            } else {
                @Suppress("DEPRECATION")
                val bayrak = android.view.WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or android.view.WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON
                if (acik) window.addFlags(bayrak) else window.clearFlags(bayrak)
            }
        } catch (e: Exception) {}
    }

    private fun girisDonusu(intent: Intent?) {
        val veri = intent?.data ?: return
        if (veri.scheme != "gloxorg" || veri.host != "giris") return
        chromeGirisBekliyor = false
        sayfayaGoogleVer(veri.getQueryParameter("t"))
        // Aynı dönüş ikinci kez işlenmesin
        intent?.data = null
    }

    /** Google anahtarını sayfaya verir (anahtar yoksa/geçersizse "vazgeçildi" bildirir). */
    private fun sayfayaGoogleVer(anahtar: String?) {
        val cagri = if (anahtar != null && Regex("^[A-Za-z0-9._\\-]+$").matches(anahtar)) {
            "window.gloxNativeGoogle('" + anahtar + "')"
        } else {
            "window.gloxNativeGoogleIptal && window.gloxNativeGoogleIptal()"
        }
        // Sayfanın işlevi hazır olana kadar kısa aralıklarla dene (sayfa yeniden yüklenmiş olabilir)
        val js = "(function f(n){if(window.gloxNativeGoogle){" + cagri + "}else if(n>0){setTimeout(function(){f(n-1)},300)}})(60);"
        val w = web
        if (w != null && sayfaHazir) {
            w.evaluateJavascript(js, null)
        } else {
            bekleyenGirisJs = js
        }
    }

    /**
     * GOOGLE GİRİŞİ — telefonda KAYITLI Google hesabıyla (Facebook/Instagram gibi): alttan "... olarak devam et"
     * penceresi çıkar, şifre/onay/sayfa gidip gelmesi YOK. Chrome yolu (missing initial state, otomatik dönememe)
     * yerine bu kullanılır. Firebase'de uygulamanın parmak izi (SHA-1) kayıtlı değilse ya da başka bir sorun olursa
     * ESKİ Chrome yoluna düşer (hiçbir şey bozulmaz).
     */
    private fun googleNativeGiris() {
        try {
            val cm = CredentialManager.create(this)
            val secenek = GetSignInWithGoogleOption.Builder(WEB_CLIENT_ID).build()
            val istek = GetCredentialRequest.Builder().addCredentialOption(secenek).build()
            cm.getCredentialAsync(this, istek, CancellationSignal(), Executor { r -> runOnUiThread(r) },
                object : CredentialManagerCallback<GetCredentialResponse, GetCredentialException> {
                    override fun onResult(result: GetCredentialResponse) {
                        val c = result.credential
                        if (c is CustomCredential && c.type == GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL) {
                            try {
                                sayfayaGoogleVer(GoogleIdTokenCredential.createFrom(c.data).idToken)
                                return
                            } catch (e: Exception) {}
                        }
                        chromeIleGiris("kimlik-turu")
                    }

                    override fun onError(e: GetCredentialException) {
                        if (e is GetCredentialCancellationException) {
                            sayfayaGoogleVer(null) // kullanıcı vazgeçti → giriş ekranı eski haline döner
                            return
                        }
                        chromeIleGiris(e.javaClass.simpleName + " " + (e.errorMessage ?: ""))
                    }
                })
        } catch (e: Exception) {
            chromeIleGiris(e.javaClass.simpleName)
        }
    }

    /**
     * Yedek yol: telefondaki Google hesabıyla giriş olmazsa Google girişi Chrome penceresinde yapılır (sessizce).
     * ?p= ile kendi paket adımızı bildiririz → giriş anahtarı SADECE bu uygulamaya geri döner.
     */
    @Suppress("UNUSED_PARAMETER")
    private fun chromeIleGiris(sebep: String) {
        chromeGirisBekliyor = true
        ozelSekmeAc("https://gloxorg.com/glox-google.html?p=" + Uri.encode(packageName))
    }

    /** Sayfa (gloxorg.com) buradan "Google ile giriş" ister → giriş Chrome penceresinde yapılır. */
    inner class GloxKopru {
        @JavascriptInterface
        fun fcmToken(): String = GloxMesajServisi.tokenOku(this@MainActivity)

        @JavascriptInterface
        fun bildirimIzniIste() {
            runOnUiThread { bildirimIzniSor(true) }
        }

        @JavascriptInterface
        fun googleGiris() {
            runOnUiThread { googleNativeGiris() }
        }

        /** Menüdeki "Telefon bildirimleri" düğmesi doğru durumu göstersin (WebView'de Notification.permission yok). */
        @JavascriptInterface
        fun bildirimIzniVar(): Boolean = try {
            (getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).areNotificationsEnabled()
        } catch (e: Exception) { false }

        /** Kilitli/kapalı ekranda gelen arama TAM EKRAN açılabilir mi (Android 14+ izni). Teşhis kutusu gösterir. */
        @JavascriptInterface
        fun tamEkranIzniVar(): Boolean = try {
            if (Build.VERSION.SDK_INT < 34) true
            else (getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).canUseFullScreenIntent()
        } catch (e: Exception) { true }

        /** Tam ekran arama izninin ayar sayfasını aç (teşhis kutusundaki "İzin ver" düğmesi). */
        @JavascriptInterface
        fun tamEkranIzniAc() { runOnUiThread { tamEkranAyariniAc() } }

        /** Gloxoo konuşsun: metni telefonun ses motoruyla okur. Bitince sayfaya window.__gloxTts('bitti', id) haber verir. */
        @JavascriptInterface
        fun konus(metin: String, dil: String, hiz: Float, ton: Float, id: String): Boolean {
            val t = tts ?: return false
            if (!ttsHazir) return false
            runOnUiThread {
                try {
                    val r = t.setLanguage(Locale.forLanguageTag(if (dil.isBlank()) "tr-TR" else dil))
                    if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) t.setLanguage(Locale.forLanguageTag("tr-TR"))
                    t.setSpeechRate(hiz.coerceIn(0.5f, 2f))
                    t.setPitch(ton.coerceIn(0.5f, 2f))
                    t.speak(metin, TextToSpeech.QUEUE_ADD, null, id)
                } catch (e: Exception) { sayfayaSesOlayi("hata", id) }
            }
            return true
        }

        @JavascriptInterface
        fun sustur() { runOnUiThread { try { tts?.stop() } catch (e: Exception) {} } }

        @JavascriptInterface
        fun sesHazir(): Boolean = ttsHazir

        /** Gelen aramada TELEFONUN KENDİ zil sesi (WhatsApp gibi). true → çalmaya başladı; false gelirse susar. */
        @JavascriptInterface
        fun telefonZili(cal: Boolean): Boolean {
            runOnUiThread { if (cal) telefonZiliBaslat() else telefonZiliDurdur() }
            return true
        }

        /** Sayfa: bildirimdeki "Reddet" ile açılan arama veritabanında reddedildi → uygulama arkaya çekilsin. */
        @JavascriptInterface
        fun reddetBitti() {
            runOnUiThread {
                if (!reddetIcinAcildi) return@runOnUiThread
                reddetIcinAcildi = false
                try { moveTaskToBack(true) } catch (e: Exception) {}
            }
        }

        /** Sayfa PDF/Excel/foto üretti (WebView sayfa-içi dosyayı İNDİREMİYOR, "paylaş" da yok) → uygulama dosyayı
         *  İndirilenler/GLOXORG'a kaydeder ve "Aç / Gönder" sorar. Yazılar sayfadan gelir (kullanıcının dili). */
        @JavascriptInterface
        fun dosyaVer(b64: String, ad: String, tur: String, baslik: String, acYazi: String, gonderYazi: String): Boolean {
            return try {
                val bayt = android.util.Base64.decode(b64, android.util.Base64.DEFAULT)
                val temizAd = ad.replace(Regex("[\\\\/:*?\"<>|]"), "_").ifBlank { "GLOXORG" }
                val klasor = java.io.File(cacheDir, "paylas").apply { mkdirs() }
                val dosya = java.io.File(klasor, temizAd)
                dosya.writeBytes(bayt)
                indirilenlereKaydet(bayt, temizAd, tur)
                val uri = androidx.core.content.FileProvider.getUriForFile(this@MainActivity, "$packageName.dosyalar", dosya)
                runOnUiThread { dosyaSecenekleri(uri, tur, baslik, acYazi, gonderYazi) }
                true
            } catch (e: Exception) { false }
        }

        /** Ayrı düğmeler (B491): islem="indir" → İndirilenler/GLOXORG'a kaydet + PDF'i AÇ (görsün);
         *  islem="gonder" → doğrudan gönder penceresi (WhatsApp vb.); başka → "Aç / Gönder" sorar. */
        @JavascriptInterface
        fun dosyaIslem(b64: String, ad: String, tur: String, islem: String, kayitYazi: String, acYazi: String, gonderYazi: String): Boolean {
            return try {
                val bayt = android.util.Base64.decode(b64, android.util.Base64.DEFAULT)
                val temizAd = ad.replace(Regex("[\\\\/:*?\"<>|]"), "_").ifBlank { "GLOXORG" }
                val klasor = java.io.File(cacheDir, "paylas").apply { mkdirs() }
                val dosya = java.io.File(klasor, temizAd)
                dosya.writeBytes(bayt)
                val uri = androidx.core.content.FileProvider.getUriForFile(this@MainActivity, "$packageName.dosyalar", dosya)
                when (islem) {
                    "gonder" -> runOnUiThread { gonderAc(uri, tur, gonderYazi) }
                    "indir" -> if (tur.startsWith("image/") && Build.VERSION.SDK_INT >= 29 && galeriyeKaydet(bayt, temizAd, tur)) {
                        // RESİM → telefonun GALERİSİNE (Resimler/GLOXORG), görüntüleyici açılmaz, sadece "kaydedildi" yazısı (27 Kas)
                        runOnUiThread { try { android.widget.Toast.makeText(this@MainActivity, kayitYazi, android.widget.Toast.LENGTH_LONG).show() } catch (e: Exception) {} }
                    } else {
                        indirilenlereKaydet(bayt, temizAd, tur)
                        runOnUiThread {
                            try { android.widget.Toast.makeText(this@MainActivity, kayitYazi, android.widget.Toast.LENGTH_LONG).show() } catch (e: Exception) {}
                            try {
                                startActivity(Intent(Intent.ACTION_VIEW).apply { setDataAndType(uri, tur); addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION) })
                            } catch (e: Exception) {}
                        }
                    }
                    else -> {
                        indirilenlereKaydet(bayt, temizAd, tur)
                        runOnUiThread { dosyaSecenekleri(uri, tur, kayitYazi, acYazi, gonderYazi) }
                    }
                }
                true
            } catch (e: Exception) { false }
        }

        /** Dokumentem vb. dış siteyi GLOXORG'u KAPATMADAN üstte tarayıcı penceresinde aç (13 Ara: aynı pencerede açınca
         *  GLOXORG kapanıyor, dönüşte baştan yükleniyordu). Güvenlik: sadece izinli adresler. */
        @JavascriptInterface
        fun disSekmeAc(url: String): Boolean {
            if (!url.startsWith("https://dokumentem.com/") && !url.startsWith("https://wordifox.com/")) return false
            runOnUiThread { try { ozelSekmeAc(url) } catch (e: Exception) {} }
            return true
        }

        /** Sayfa "Yazdır" dedi: WebView'de window.print() ÇALIŞMAZ → telefonun yazıcı ekranını biz açarız
         *  (sayfadaki @media print kuralları geçerli: sadece hazırlanan yazdır alanı basılır). */
        @JavascriptInterface
        fun yazdir(baslik: String) {
            runOnUiThread {
                try {
                    val w = web ?: return@runOnUiThread
                    val ad = baslik.ifBlank { "GLOXORG" }
                    val pm = getSystemService(Context.PRINT_SERVICE) as android.print.PrintManager
                    pm.print(ad, w.createPrintDocumentAdapter(ad), android.print.PrintAttributes.Builder()
                        .setMediaSize(android.print.PrintAttributes.MediaSize.ISO_A4).build())
                } catch (e: Exception) {}
            }
        }

        /** Sayfa: arama ekranı açık mı (gelen/aktif arama). Kilit üstünde açıldıysak arama bitince kilidin arkasına çekilir. */
        @JavascriptInterface
        fun aramaEkrani(var_: Boolean) {
            runOnUiThread {
                if (var_) aramaGoruldu = true
                else if (kilitUstunde && aramaGoruldu) { aramaGoruldu = false; kilitUstundeGoster(false) }
            }
        }
    }

    private fun sesMotorunuKur() {
        if (tts != null) return
        try {
            tts = TextToSpeech(applicationContext) { durum ->
                ttsHazir = (durum == TextToSpeech.SUCCESS)
                if (!ttsHazir) return@TextToSpeech
                try { tts?.setLanguage(Locale.forLanguageTag("tr-TR")) } catch (e: Exception) {}
                tts?.setOnUtteranceProgressListener(object : UtteranceProgressListener() {
                    override fun onStart(id: String?) { sayfayaSesOlayi("basladi", id) }
                    override fun onDone(id: String?) { sayfayaSesOlayi("bitti", id) }
                    @Deprecated("Deprecated in Java")
                    override fun onError(id: String?) { sayfayaSesOlayi("hata", id) }
                    override fun onError(id: String?, kod: Int) { sayfayaSesOlayi("hata", id) }
                    override fun onStop(id: String?, kesildi: Boolean) { sayfayaSesOlayi("durdu", id) }
                })
            }
        } catch (e: Exception) { tts = null }
    }

    private fun sayfayaSesOlayi(olay: String, id: String?) {
        val i = (id ?: "").replace(Regex("[^A-Za-z0-9_-]"), "")
        runOnUiThread { try { web?.evaluateJavascript("window.__gloxTts&&window.__gloxTts('$olay','$i')", null) } catch (e: Exception) {} }
    }

    // Chrome Custom Tab (uygulama içinde açılan Chrome penceresi). Paketi AÇIKÇA seçiyoruz ki
    // gloxorg.com bağlantısını eski Play uygulaması (com.gloxorg.twa) kapmasın.
    private fun ozelSekmeAc(url: String) {
        val i = Intent(Intent.ACTION_VIEW, Uri.parse(url))
        val ek = Bundle()
        ek.putBinder("android.support.customtabs.extra.SESSION", null)
        i.putExtras(ek)
        i.putExtra("android.support.customtabs.extra.TOOLBAR_COLOR", ALTIN)
        val tarayicilar = listOf("com.android.chrome", "com.chrome.beta", "com.sec.android.app.sbrowser", "com.microsoft.emmx", "org.mozilla.firefox")
        for (p in tarayicilar) {
            try {
                i.setPackage(p)
                startActivity(i)
                return
            } catch (e: ActivityNotFoundException) {
            } catch (e: Exception) {
            }
        }
        try {
            i.setPackage(null)
            startActivity(i)
        } catch (e: Exception) {}
    }

    /** Altın zemin + GLOXORG logosu + dönen halka — sayfa gelene kadar görünür (bomboş ekran olmaz). */
    private fun acilisOrtusuYap(): View {
        val fon = FrameLayout(this)
        fon.setBackgroundColor(ALTIN)
        fon.isClickable = true // alttaki sayfaya dokunma geçmesin

        val kutu = LinearLayout(this)
        kutu.orientation = LinearLayout.VERTICAL
        kutu.gravity = Gravity.CENTER

        val logo = ImageView(this)
        logo.setImageResource(R.drawable.gloxorg_logo)
        val lp = LinearLayout.LayoutParams(dp(96), dp(96))
        lp.gravity = Gravity.CENTER
        logo.layoutParams = lp
        kutu.addView(logo)

        val halka = ProgressBar(this)
        val hp = LinearLayout.LayoutParams(dp(36), dp(36))
        hp.gravity = Gravity.CENTER
        hp.topMargin = dp(22)
        halka.layoutParams = hp
        kutu.addView(halka)

        val klp = FrameLayout.LayoutParams(
            ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER
        )
        fon.addView(kutu, klp)
        return fon
    }

    private fun ortuGoster(goster: Boolean) {
        ortu?.visibility = if (goster) View.VISIBLE else View.GONE
    }

    private fun dp(v: Int): Int = (v * resources.displayMetrics.density).toInt()

    @SuppressLint("SetJavaScriptEnabled")
    private fun yeniWebViewKur() {
        val w = WebView(this)

        val s = w.settings
        s.javaScriptEnabled = true
        s.domStorageEnabled = true          // localStorage / oturum / ayarlar
        s.databaseEnabled = true            // IndexedDB (Firebase giriş kalıcılığı)
        s.mediaPlaybackRequiresUserGesture = false
        s.allowFileAccess = true
        s.allowContentAccess = true
        s.loadWithOverviewMode = true
        s.useWideViewPort = true
        s.javaScriptCanOpenWindowsAutomatically = true
        s.setSupportMultipleWindows(false)
        s.setGeolocationEnabled(true)
        s.cacheMode = WebSettings.LOAD_DEFAULT
        s.mixedContentMode = WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE
        // YAZI BOYUTU SABİT (B456, kullanıcı Redmi: "her şey iri, yazılar birbirine girmiş, GLOXORG yazısını düğmeler kapatıyor"):
        //   telefonun "yazı boyutu" ayarı büyükse WebView sayfanın yazılarını da büyütüyordu → tasarım taşıyordu. Artık her
        //   telefonda sayfa TASARLANDIĞI boyutta (%100) görünür.
        s.textZoom = 100

        CookieManager.getInstance().setAcceptCookie(true)
        CookieManager.getInstance().setAcceptThirdPartyCookies(w, true)

        // GOOGLE GİRİŞİ: WebView kimliğindeki "wv" (sarmalanmış tarayıcı) işaretini kaldır → Google
        // "disallowed_useragent" ile girişi engellemesin, normal Chrome gibi görüp izin versin.
        // AYRICA "GloxorgApp" ekle → site, uygulama içinde olduğumuzu anlar ve Google girişinde POPUP
        // yerine REDIRECT kullanır (popup WebView'de geri konuşamaz → sarı ekran oluyordu). "wv" olmadığı
        // için Google yine izin verir, "GloxorgApp" ise Google'ı engellemez (sadece site bizi tanır).
        try {
            val ua = s.userAgentString ?: ""
            val temiz = ua.replace("; wv)", ")").replace("; wv", "").replace(" wv", "")
            s.userAgentString = "$temiz GloxorgApp/1.0"
        } catch (e: Exception) {}

        w.setBackgroundColor(ALTIN) // yüklenirken WebView'in kendi zemini de altın (beyaz/siyah flaş yok)
        // ARKA PLANDA SAYFA ÖLDÜRÜLMESİN (B456, kullanıcı: "bir dakika arka pencerede kalsa açınca gene baştan yükleniyor"):
        //   sayfanın motoru (renderer) "önemli" işaretlenir; uygulama görünmezken de bu öncelik korunur → telefon hafıza
        //   kazanmak için onu daha geç kapatır. (Telefon yine de kapatırsa onRenderProcessGone sayfayı yeniden kurar.)
        if (Build.VERSION.SDK_INT >= 26) {
            try { w.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false) } catch (e: Exception) {}
        }
        w.addJavascriptInterface(GloxKopru(), "AndroidGlox") // sayfa → uygulama: Google girişi
        sayfaHazir = false

        w.webViewClient = object : WebViewClient() {
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url.toString()
                // Site + Google/Firebase giriş akışı AYNI pencerede kalsın; http(s) dış linkler de WebView içinde açılsın
                if (url.startsWith("http://") || url.startsWith("https://")) return false
                // mailto:, tel:, whatsapp:, intent: vb. → sistem uygulaması
                return try {
                    startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)))
                    true
                } catch (e: Exception) {
                    true
                }
            }

            override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
                sayfaHatali = false
            }

            // Ana sayfa yüklenemedi (internet uyanmamış / kesik) → çirkin hata sayfası yerine logolu ekran + otomatik tekrar
            override fun onReceivedError(view: WebView?, request: WebResourceRequest?, error: WebResourceError?) {
                if (request == null || !request.isForMainFrame) return
                sayfaHatali = true
                ortuGoster(true)
                val bekle = minOf(1500L * (hataSayisi + 1), 8000L)
                hataSayisi++
                view?.postDelayed({
                    try { view.loadUrl(BASLANGIC_URL) } catch (e: Exception) {}
                }, bekle)
            }

            override fun onPageFinished(view: WebView?, url: String?) {
                if (sayfaHatali) return // hata sayfası: örtü kalsın, tekrar deneme sürüyor
                hataSayisi = 0
                // Sayfa geldi → markalı açılış örtüsünü kaldır (kısa gecikme: ilk boyama otursun)
                view?.postDelayed({ ortuGoster(false) }, 350)
                sayfaHazir = true
                val tok = GloxMesajServisi.tokenOku(this@MainActivity)
                if (tok.isNotEmpty()) sayfayaTokenVer(tok)
                view?.postDelayed({ bildirimIzniSor(false) }, 3000)
                view?.postDelayed({ tamEkranIzniSor() }, 8000)
                // Arama bildiriminden "Cevapla" ile açıldıysa sayfaya bildir
                bekleyenAramaJs?.let { aj -> bekleyenAramaJs = null; view?.evaluateJavascript(aj, null) }
                // Chrome'dan dönen Google anahtarı bekliyorsa şimdi ver
                val js = bekleyenGirisJs
                if (js != null) {
                    bekleyenGirisJs = null
                    view?.evaluateJavascript(js, null)
                }
            }

            // *** SARI PERDE ÇÖZÜMÜ ***
            override fun onRenderProcessGone(view: WebView?, detail: RenderProcessGoneDetail?): Boolean {
                // Render süreci öldü → markalı örtüyü göster, ölü WebView'i at, yenisini kur
                ortuGoster(true)
                yenidenKur()
                return true // ele aldık → uygulama ÇÖKMEZ, sayfa yeniden gelir
            }
        }

        w.webChromeClient = object : WebChromeClient() {
            // Fotoğraf/dosya YÜKLEME (paylaşım, profil foto vb.)
            override fun onShowFileChooser(
                webView: WebView?,
                callback: ValueCallback<Array<Uri>>?,
                params: FileChooserParams?
            ): Boolean {
                dosyaCallback?.onReceiveValue(null)
                dosyaCallback = callback
                kameraCikti = null
                // "Kamerayla çek" (sayfadaki capture="...") → GALERİ DEĞİL doğrudan KAMERA açılır (13 Kas düzeltmesi:
                //   eskiden createIntent() capture'ı yok sayıyor, her seferinde galeri açılıyordu).
                if (params?.isCaptureEnabled == true) {
                    val turler = (params.acceptTypes ?: emptyArray()).joinToString(",").lowercase()
                    bekleyenKameraVideo = turler.contains("video") && !turler.contains("image")
                    if (izinVar(Manifest.permission.CAMERA)) {
                        if (kameraAc(bekleyenKameraVideo)) return true
                        dosyaCallback = null
                        return false
                    }
                    requestPermissions(arrayOf(Manifest.permission.CAMERA), IZIN_KAMERA_CEK)
                    return true
                }
                val intent = params?.createIntent() ?: Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                }
                return try {
                    startActivityForResult(Intent.createChooser(intent, "Seç"), DOSYA_SEC)
                    true
                } catch (e: Exception) {
                    dosyaCallback = null
                    false
                }
            }

            // Konum izni (yakındaki profesyoneller / harita)
            override fun onGeolocationPermissionsShowPrompt(origin: String?, callback: GeolocationPermissions.Callback?) {
                if (izinVar(Manifest.permission.ACCESS_FINE_LOCATION) || izinVar(Manifest.permission.ACCESS_COARSE_LOCATION)) {
                    callback?.invoke(origin, true, false)
                } else {
                    bekleyenKonum = Pair(origin, callback)
                    requestPermissions(
                        arrayOf(Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION),
                        IZIN_KONUM
                    )
                }
            }

            // Kamera + mikrofon (Glome görüntülü/sesli arama)
            override fun onPermissionRequest(request: PermissionRequest?) {
                request ?: return
                val res = request.resources
                val gerekli = ArrayList<String>()
                if (res.contains(PermissionRequest.RESOURCE_VIDEO_CAPTURE) && !izinVar(Manifest.permission.CAMERA)) {
                    gerekli.add(Manifest.permission.CAMERA)
                }
                if (res.contains(PermissionRequest.RESOURCE_AUDIO_CAPTURE) && !izinVar(Manifest.permission.RECORD_AUDIO)) {
                    gerekli.add(Manifest.permission.RECORD_AUDIO)
                }
                if (gerekli.isEmpty()) {
                    try { request.grant(res) } catch (e: Exception) {}
                } else {
                    bekleyenIzinIstegi = request
                    requestPermissions(gerekli.toTypedArray(), IZIN_KAMERA_MIC)
                }
            }
        }

        // İNDİRME (paylaşılan foto/video indir) → sistem indirme yöneticisi
        w.setDownloadListener { url, _, _, _, _ ->
            try {
                val req = DownloadManager.Request(Uri.parse(url))
                req.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
                req.setDestinationInExternalPublicDir(
                    Environment.DIRECTORY_DOWNLOADS,
                    "gloxorg_" + System.currentTimeMillis()
                )
                (getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager).enqueue(req)
            } catch (e: Exception) {}
        }

        // WebView'i örtünün ALTINA ekle (örtü varsa index 0)
        val root = kok
        if (root != null) {
            root.addView(w, 0, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        }
        web = w
        w.loadUrl(BASLANGIC_URL)
    }

    // Render süreci öldü → ölü WebView'i at, yenisini kur (bomboş sarı ekran OLMAZ)
    private fun yenidenKur() {
        try {
            val eski = web
            (eski?.parent as? ViewGroup)?.removeView(eski)
            eski?.destroy()
        } catch (e: Exception) {}
        web = null
        yeniWebViewKur()
    }

    private fun izinVar(izin: String): Boolean =
        checkSelfPermission(izin) == PackageManager.PERMISSION_GRANTED

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        when (requestCode) {
            IZIN_KAMERA_MIC -> {
                val istek = bekleyenIzinIstegi
                bekleyenIzinIstegi = null
                if (istek != null) {
                    val hepsiVerildi = grantResults.isNotEmpty() && grantResults.all { it == PackageManager.PERMISSION_GRANTED }
                    try {
                        if (hepsiVerildi) istek.grant(istek.resources) else istek.deny()
                    } catch (e: Exception) {}
                }
            }
            IZIN_KAMERA_CEK -> {
                val verildi = grantResults.isNotEmpty() && grantResults.all { it == PackageManager.PERMISSION_GRANTED }
                if (!(verildi && kameraAc(bekleyenKameraVideo))) {
                    dosyaCallback?.onReceiveValue(null)
                    dosyaCallback = null
                }
            }
            IZIN_KONUM -> {
                val (origin, cb) = bekleyenKonum ?: Pair(null, null)
                bekleyenKonum = null
                val verildi = grantResults.isNotEmpty() && grantResults.any { it == PackageManager.PERMISSION_GRANTED }
                cb?.invoke(origin, verildi, false)
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode == DOSYA_SEC) {
            val cb = dosyaCallback
            dosyaCallback = null
            if (cb == null) return
            val cikti = kameraCikti
            kameraCikti = null
            if (cikti != null) {
                // Kameradan dönüş: çekilen dosya (bazı video uygulamaları kendi adresini data ile verir)
                val sonucK: Array<Uri>? = if (resultCode == Activity.RESULT_OK) {
                    val dosyaDolu = try { contentResolver.openFileDescriptor(cikti, "r")?.use { it.statSize > 0 } ?: false } catch (e: Exception) { false }
                    val donen = data?.data
                    when {
                        dosyaDolu -> arrayOf(cikti)
                        donen != null -> arrayOf(donen)
                        else -> null
                    }
                } else null
                cb.onReceiveValue(sonucK)
                return
            }
            val sonuc: Array<Uri>? = if (resultCode == Activity.RESULT_OK && data != null) {
                val clip = data.clipData
                when {
                    clip != null -> Array(clip.itemCount) { i -> clip.getItemAt(i).uri }
                    data.data != null -> arrayOf(data.data!!)
                    else -> null
                }
            } else null
            cb.onReceiveValue(sonuc)
        }
    }

    // Dosyanın bir kopyası İndirilenler/GLOXORG klasörüne (Android 10+; izin gerekmez). Eski telefonlarda atlanır.
    private fun indirilenlereKaydet(bayt: ByteArray, ad: String, tur: String) {
        if (Build.VERSION.SDK_INT < 29) return
        try {
            val d = android.content.ContentValues().apply {
                put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, ad)
                put(android.provider.MediaStore.MediaColumns.MIME_TYPE, tur)
                put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/GLOXORG")
            }
            val u = contentResolver.insert(android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI, d) ?: return
            contentResolver.openOutputStream(u)?.use { it.write(bayt) }
        } catch (e: Exception) {}
    }

    // Resmin galeride görünmesi için Resimler/GLOXORG klasörüne kaydeder (Android 10+, izin gerekmez). Başarılıysa true.
    private fun galeriyeKaydet(bayt: ByteArray, ad: String, tur: String): Boolean {
        return try {
            val d = android.content.ContentValues().apply {
                put(android.provider.MediaStore.MediaColumns.DISPLAY_NAME, ad)
                put(android.provider.MediaStore.MediaColumns.MIME_TYPE, tur)
                put(android.provider.MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/GLOXORG")
            }
            val u = contentResolver.insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, d) ?: return false
            contentResolver.openOutputStream(u)?.use { it.write(bayt) } ?: return false
            true
        } catch (e: Exception) { false }
    }

    // "Aç" → PDF okuyucuda TAM EKRAN açılır; "Gönder" → WhatsApp/e-posta vb.
    private fun dosyaSecenekleri(uri: Uri, tur: String, baslik: String, acYazi: String, gonderYazi: String) {
        val ac = {
            try {
                startActivity(Intent(Intent.ACTION_VIEW).apply {
                    setDataAndType(uri, tur)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                })
            } catch (e: Exception) { gonderAc(uri, tur, gonderYazi) }
        }
        try {
            AlertDialog.Builder(this)
                .setTitle(baslik.ifBlank { "GLOXORG" })
                .setPositiveButton(acYazi.ifBlank { "Aç" }) { _, _ -> ac() }
                .setNegativeButton(gonderYazi.ifBlank { "Gönder" }) { _, _ -> gonderAc(uri, tur, gonderYazi) }
                .show()
        } catch (e: Exception) { ac() }
    }

    private fun gonderAc(uri: Uri, tur: String, gonderYazi: String) {
        try {
            val n = Intent(Intent.ACTION_SEND).apply {
                type = tur
                putExtra(Intent.EXTRA_STREAM, uri)
                clipData = android.content.ClipData.newRawUri("", uri)
                addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
            }
            startActivity(Intent.createChooser(n, gonderYazi.ifBlank { "Gönder" }))
        } catch (e: Exception) {}
    }

    // Telefonun kamera uygulamasını açar; çekilen dosya uygulamanın kendi klasörüne yazılır (FileProvider ile paylaşılır).
    private fun kameraAc(video: Boolean): Boolean {
        return try {
            val klasor = java.io.File(cacheDir, "kamera").apply { mkdirs() }
            val dosya = java.io.File(klasor, "cekim_" + System.currentTimeMillis() + if (video) ".mp4" else ".jpg")
            val uri = androidx.core.content.FileProvider.getUriForFile(this, "$packageName.dosyalar", dosya)
            val niyet = Intent(if (video) android.provider.MediaStore.ACTION_VIDEO_CAPTURE else android.provider.MediaStore.ACTION_IMAGE_CAPTURE).apply {
                putExtra(android.provider.MediaStore.EXTRA_OUTPUT, uri)
                addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_READ_URI_PERMISSION)
                clipData = android.content.ClipData.newRawUri("", uri)
            }
            kameraCikti = uri
            startActivityForResult(niyet, DOSYA_SEC)
            true
        } catch (e: Exception) {
            kameraCikti = null
            false
        }
    }

    // Geri: açık pencereyi/önceki ekranı kapat; gidilecek yer yoksa uygulama KAPANMAZ, arka plana geçer
    // (geri dönünce sayfa yeniden yüklenmeden olduğu gibi açılır).
    private fun geriBas() {
        val w = web
        if (w != null && w.canGoBack()) w.goBack() else moveTaskToBack(true)
    }

    // Android 12 ve öncesi (13+ yukarıdaki yeni yöntemi kullanır)
    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        geriBas()
    }

    override fun onPause() {
        super.onPause()
        onPlanda = false
        // Arka plana geçiyoruz → sayfadaki video/ses ve Gloxoo sussun (WebView'de visibilitychange her zaman gelmiyor).
        // Glome araması (canlı akış) sayfa tarafında hariç tutulur, arka planda sürer.
        try { web?.evaluateJavascript("window.dispatchEvent(new Event('glox-arka-plan'))", null) } catch (e: Exception) {}
        try { web?.onPause() } catch (e: Exception) {}
    }

    override fun onResume() {
        super.onResume()
        onPlanda = true
        AramaZili.kapat(this, null) // uygulama ekrana geldi → telefon zili sussun (sayfa kendi arama ekranını gösterir)
        try { web?.onResume() } catch (e: Exception) {}
        // Sayfaya "öne geldim" haberi → yeni sürüm yayınlandıysa sayfa BU ANDA bir kez kendini yeniler (B443 otomatik güncelleme)
        try { web?.evaluateJavascript("window.dispatchEvent(new Event('glox-on-plan'))", null) } catch (e: Exception) {}
        // Arka plandan dönüşte sayfa YENİLENMEZ (Facebook gibi: kaldığın yerden ANINDA devam).
        // Sadece telefon sayfanın motorunu öldürdüyse onRenderProcessGone yeniden kurar.
        // Chrome giriş penceresi anahtar getirmeden kapandıysa (çarpı/geri) → sayfadaki "giriş yapılıyor" beklemesi biter.
        // (Anahtarla dönüşte onNewIntent, onResume'dan ÖNCE çalışır ve bayrağı indirir.)
        if (chromeGirisBekliyor) {
            chromeGirisBekliyor = false
            sayfayaGoogleVer(null)
        }
    }

    companion object {
        /** Uygulama şu an ekranda mı (öndeyse bildirimi sayfa gösterir, servis çift göstermez) */
        @Volatile var onPlanda = false
        private var aktif: WeakReference<MainActivity>? = null
        /** Bildirim anahtarı değişti (servisten) → uygulama açıksa siteye ver */
        fun tokenDegisti(tok: String) {
            val a = aktif?.get() ?: return
            try { a.runOnUiThread { a.sayfayaTokenVer(tok) } } catch (e: Exception) {}
        }
    }

    override fun onDestroy() {
        if (aktif?.get() === this) aktif = null
        telefonZiliDurdur()
        try { tts?.stop(); tts?.shutdown() } catch (e: Exception) {}
        tts = null
        try {
            val w = web
            (w?.parent as? ViewGroup)?.removeView(w)
            w?.destroy()
        } catch (e: Exception) {}
        web = null
        super.onDestroy()
    }
}
