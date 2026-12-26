# Yurt Dışı Öğretmenlik 2027 — MEB Sınav Hazırlık Platformu

**2027 MEB Yurt Dışında Görevlendirilecek Öğretmenleri Seçme Sınavı** kılavuzuna tam uyumlu, sıfır bağımlılıklı, çevrimdışı çalışabilen ve tarayıcı içi veri kaydı (`localStorage`) sunan kapsamlı sınav hazırlık web uygulaması.

## 2027 MEB Yazılı Sınav Yapısı (60 Soru · 75 Dakika)

| Bölüm | Sınav Alanı | Soru Sayısı | Ağırlık |
| :---: | :--- | :---: | :---: |
| **I** | Türkçe, Türk Kültürü ve Edebiyatı | 16 | %26,7 |
| **II** | Tarih ve Coğrafya | 16 | %26,7 |
| **III** | Eğitim Bilimleri *(Sınıf Yönetimi, Ölçme-Değerlendirme, Rehberlik & Özel Eğitim dâhil)* | 18 | %30,0 |
| **IV** | Mevzuat ve Genel Kültür *(2003/5753 BKK, 657 DMK, 1 Sayılı CBK MEB)* | 10 | %16,7 |
| | **Toplam** | **60** | **%100** |

> **Puanlama:** `(Doğru Sayısı / 60) × 100` (yanlış cevaplar doğruyu götürmez). Yazılı baraj **60 puan (36 doğru)**, Sözlü baraj **60 puan**, Temsil Yeteneği barajı **70 puan**dır.

## Öne Çıkan Özellikler

- **Çalışma Merkezi:** 7 Şubat 2027 yazılı sınavına canlı geri sayım, 4 sınav alanında ilerleme çubukları, 10 deneme ve 18 konu ünitesi tamamlama takibi.
- **10 Bağımsız Resmî Deneme Sınavı + Karma Mod:** 600 benzersiz sorudan oluşan **Deneme 1 – Deneme 10** (denemeler arası soru tekrarı olmadan her biri 16 + 16 + 18 + 10 = 60 soru, 75 dakika), 1–60 soru gezgini, bayraklama, klavye kısayolları (`←/→`, `A–D`, `F`) ve ayrıntılı sonuç karnesi.
- **Konu Testleri & Yanlış Defteri:** 600 çözümlü soru havuzunda (160 Türkçe/Kültür, 160 Tarih/Coğrafya, 180 Eğitim, 100 Mevzuat) anında gerekçeli açıklama, soru kaydetme ve hatalı soruların otomatik toplandığı Yanlış Defteri.
- **Detaylı Konu Anlatımı & Mevzuat Rehberi (18 Ünite):** Her kategoride (4 Türkçe & Kültür, 4 Tarih & Coğrafya, 6 Eğitim Bilimleri, 4 Mevzuat & Genel Kültür) öğrenme hedefleri, alt başlıklar, karşılaştırma tabloları, hafıza kodlamaları, MEB sınav tuzakları, arama ve *Okundu* takibi.
- **3D Bilgi Kartları (40 Kart):** Kritik 2003/5753 sayıları, UNESCO mirasları, eğitim bilimleri ve tarih-coğrafya özetleri için aktif hatırlama kartları (`Boşluk` ile çevirme, "Öğrendim / Tekrar Et" takibi).
- **Sözlü & Temsil Yeteneği Mülakat Stüdyosu:** 5 resmî ölçütlü (5 × 20 = 100 puan) öz değerlendirme paneli, 16 komisyon sorusu, konuşma ipuçları, 2 dakikalık konuşma sayacı ve Ek-1 hazırlık rehberi.
- **Puan & Başvuru Şartı Hesaplayıcısı:** Yazılı + Sözlü + Temsil Yeteneği 3 aşamalı nihai puan hesaplayıcı, puan eşitliği öncelik sırası ve 6 soruluk başvuru uygunluk kontrol listesi.
- **Gündüz / Gece Modu & Çevrimdışı Çalışma:** Uzun çalışma oturumları için sıcak kâğıt ve göz yormayan gece teması, Service Worker desteğiyle çevrimdışı kullanım.
- **Telefon ve Bilgisayar Ana Ekran İkonu (PWA):** iOS (`apple-touch-icon`), Android (standart & adaptive `maskable` ikonlar) ve Windows/macOS masaüstü (`favicon.ico` + `manifest.webmanifest`) için özel tasarlanmış uygulama ikonu ve tek tıkla yükleme desteği.

## Cep Telefonu ve Bilgisayara Uygulama Olarak Ekleme

- **iPhone / iPad (Safari):** Alt menüden **Paylaş → Ana Ekrana Ekle** yolunu izleyin.
- **Android (Chrome / Edge):** Sol menüdeki **Yükle** düğmesine veya tarayıcı menüsünden **Uygulamayı yükle** seçeneğine dokunun.
- **Bilgisayar (Windows / macOS):** Adres çubuğundaki **Yükle** simgesi veya sol menüdeki **Yükle** düğmesiyle masaüstü uygulaması olarak kurun.

## Yerel Çalıştırma

Herhangi bir paket kurulumu (`npm install`) veya derleme adımı gerekmez. Herhangi bir statik sunucuyla hemen açabilirsiniz:

```bash
git clone https://github.com/gokmensalih72-crypto/yurtdisi-ogretmenlik-sinav-hazirlik.git
cd yurtdisi-ogretmenlik-sinav-hazirlik

# Python ile:
python3 -m http.server 4173

# veya Node.js ile:
npx serve .
```

Ardından tarayıcıda `http://localhost:4173` adresini açın.

## Testleri Çalıştırma

Soru bankası bütünlüğü, 16/16/18/10 sınav dağılımı ve 2027 puanlama formüllerini doğrulayan Node.js testleri:

```bash
node --test tests/scoring.test.mjs
```

## GitHub Pages ile Yayınlama

Depo, `.github/workflows/pages.yml` iş akışı ile GitHub Pages’e hazır olarak gelir. GitHub deposunda **Settings → Pages → Build and deployment → Source: GitHub Actions** seçerek uygulamayı saniyeler içinde canlı yayınlayabilirsiniz.

## Lisans

Bu proje [MIT Lisansı](LICENSE) altında açık kaynak olarak paylaşılmıştır.
