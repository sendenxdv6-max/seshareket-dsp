# SesHareket DSP

Telefon hoparlörü ve mikrofonuyla, kamera kullanmadan Doppler frekans kaymasını inceleyen tek sayfalık web prototipi.

## Otomatik mobil derlemeler

`main` dalına yapılan her uygun güncellemede GitHub Actions Android APK ve iOS IPA paketi üretir. En güncel paketlere sabit adreslerden ulaşılabilir:

- Android: https://github.com/sendenxdv6-max/seshareket-dsp/releases/latest/download/seshareket.apk
- iOS: https://github.com/sendenxdv6-max/seshareket-dsp/releases/latest/download/seshareket-ios-unsigned.ipa
- Tüm derlemeler: https://github.com/sendenxdv6-max/seshareket-dsp/releases

Android dosyası CI ortamında debug anahtarıyla imzalanır. iOS dosyası imzalanmamış IPA'dır; iPhone'a kurmadan önce geçerli bir Apple geliştirme imzası ve uygun profil gerekir. GitHub Releases dosyalarını otomatik yeniler; telefona kurulmuş uygulamayı kendi başına güncellemez.

## Mevcut uygulama durumu

Web uygulamasının kaynak kodu kökteki `index.html` dosyasıdır. Şu anki sürüm Aşama 1 kapsamındadır: ayarlanabilir sinüs taşıyıcı, mikrofon erişimi ve canlı spektrum. Doppler yön algılama ve hareket sınıflandırma henüz eklenmemiştir.
