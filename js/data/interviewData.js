// Mesleki Yeterlilik Sözlü Sınavı (Baraj 60) & Temsil Yeteneği Sınavı (Baraj 70) Verileri

export const ORAL_RUBRIC = [
  {
    id: 'cat-1',
    code: 'I',
    title: 'Türkçe, Türk Edebiyatı, Kültürel Miras ve Türk Kültürü',
    maxScore: 20,
    scope: 'Türk ve dünya klasikleri, UNESCO kültürel mirasımız, sanat, mimari, şehir, müzik, spor, yemek, oyun, aile ve bayramlar.',
  },
  {
    id: 'cat-2',
    code: 'II',
    title: 'Genel Türk Tarihi, İnkılap Tarihi, Coğrafya ve Türk Dünyası',
    maxScore: 20,
    scope: 'Genel Türk Tarihi, Atatürkçülük, Türkiye Coğrafyası, Türk Devletleri ve Toplulukları, Türk düşünce tarihi ve devlet felsefesi.',
  },
  {
    id: 'cat-3',
    code: 'III',
    title: 'Genel Kültür, Başvurulan Ülkeler ve Yurt Dışı Eğitim Faaliyetleri',
    maxScore: 20,
    scope: 'Başvurulan ülke grubunun eğitim sistemi, Türkiye ile ilişkileri, eğitim müşavirlikleri/ataşelikleri ve MEB yurt dışı faaliyetleri.',
  },
  {
    id: 'cat-4',
    code: 'IV',
    title: 'Öz Güven, İkna, Özetleme, İfade Yeteneği ve Muhakeme Gücü',
    maxScore: 20,
    scope: 'Konuyu dağıtmadan mantıksal bütünlükle, doğru diksiyon ve akıcı Türkçe ile özetleyebilme.',
  },
  {
    id: 'cat-5',
    code: 'V',
    title: 'Liyakat, Temsil Kabiliyeti, Davranış ve Göreve Uygunluk',
    maxScore: 20,
    scope: 'Devlet memuru vakarı, diplomatik nezaket, kriz/çatışma anlarında dengeli tutum ve kültürel temsil duruşu.',
  },
];

export const INTERVIEW_QUESTIONS = [
  {
    id: 'int-01',
    category: 'I',
    categoryLabel: 'Türkçe & Kültür',
    question: 'Yurt dışında büyüyen ve Türkçeyi yalnızca evde konuşan bir öğrenciye Dede Korkut veya Yunus Emre mirasını nasıl sevdirirsiniz?',
    tips: [
      'Soyut edebiyat tarihinden değil, değerler ve hikâye anlatımı üzerinden bağ kurun (drama, kısa öykü, müzik).',
      'Yunus Emre’nin evrensel sevgi ve hoşgörü dilini çok kültürlü sınıf ortamıyla ilişkilendirin.',
      'Velileri kültürel etkinliklere (okuma günü, bayram atölyesi) dâhil etme yaklaşımınızı vurgulayın.',
    ],
  },
  {
    id: 'int-02',
    category: 'I',
    categoryLabel: 'Türkçe & Kültür',
    question: 'Türkiye’nin UNESCO Somut Olmayan Kültürel Miras Listesi’ndeki unsurlarından üçünü örnek vererek sınıf içi etkinliğe nasıl dönüştürebileceğinizi anlatınız.',
    tips: [
      'Örnek seçin: Ebru sanatı, Karagöz-Hacivat gölge oyunu, Nasreddin Hoca fıkraları, Türk kahvesi/çay misafirperverliği.',
      'Uygulamalı etkinlik önerin: Karagöz kukla atölyesiyle diyalog ve konuşma becerisi geliştirme.',
      'Ev sahibi ülke öğrencilerini de davet ederek kültürel diplomasi boyutuna değinin.',
    ],
  },
  {
    id: 'int-03',
    category: 'I',
    categoryLabel: 'Türkçe & Kültür',
    question: 'Türk kültüründeki bayram ve misafirperverlik geleneğinin yurt dışındaki Türk çocuklarının kimlik gelişimindeki rolü nedir?',
    tips: [
      'Millî ve dinî bayramların kuşaklar arası bağ ve aidiyet duygusunu nasıl canlı tuttuğunu anlatın.',
      'Çift kültürlü kimliği bir çatışma değil, zenginlik olarak konumlandıran pedagojik dil kullanın.',
    ],
  },
  {
    id: 'int-04',
    category: 'I',
    categoryLabel: 'Türkçe & Kültür',
    question: 'Türk mimarisi veya geleneksel sanatlarımızdan birini uluslararası bir okul gününde 2 dakikada tanıtmanız istense hangisini seçer, nasıl anlatırdınız?',
    tips: [
      'Mimar Sinan ve Selimiye Camii (akustik, mühendislik, estetik) ya da Ebru sanatı (su üzerine sanat, eşsizlik) güçlü örneklerdir.',
      'Giriş–gelişme–sonuç bütünlüğünü koruyarak sade, görselleştirilebilir bir anlatım kurun.',
    ],
  },
  {
    id: 'int-05',
    category: 'II',
    categoryLabel: 'Tarih & Türk Dünyası',
    question: 'Türk Devletleri Teşkilatı ve TÜRKSOY gibi kuruluşların Türk dünyasındaki eğitim ve kültür iş birliğine katkıları nelerdir?',
    tips: [
      'Ortak tarih, ortak alfabe/dil bilinci, öğrenci değişimi ve Türk Dünyası Kültür Başkenti projelerini anın.',
      'Tam üyeleri (Türkiye, Azerbaycan, Kazakistan, Kırgızistan, Özbekistan) ve gözlemcileri (KKTC, Macaristan, Türkmenistan) doğru sayın.',
    ],
  },
  {
    id: 'int-06',
    category: 'II',
    categoryLabel: 'Tarih & Türk Dünyası',
    question: 'Türk-İslam bilginlerinin dünya bilim ve medeniyet tarihine katkılarını iki isim üzerinden özetleyiniz.',
    tips: [
      'Farabi (siyaset felsefesi, mantık, müzik), İbn Sina (El-Kanun fi’t-Tıb), Biruni (yer ölçümü, astronomi), Harezmi (cebir ve algoritma) veya Piri Reis.',
      'Bu birikimin Doğu ile Batı arasında nasıl bir köprü kurduğunu vurgulayın.',
    ],
  },
  {
    id: 'int-07',
    category: 'II',
    categoryLabel: 'Tarih & Türk Dünyası',
    question: 'Atatürk’ün "Yurtta sulh, cihanda sulh" ilkesi ile çağdaş eğitim vizyonu yurt dışı öğretmenlik görevinde size nasıl rehberlik eder?',
    tips: [
      'Barışçıl, kapsayıcı, bilimsel düşünceyi ve karşılıklı saygıyı merkeze alan öğretmen profilini vurgulayın.',
      'Tevhid-i Tedrisat ve dil/tarih bilincinin çağdaş temsil yönüne değinin.',
    ],
  },
  {
    id: 'int-08',
    category: 'II',
    categoryLabel: 'Tarih & Türk Dünyası',
    question: 'Türkiye’nin coğrafi konumunun kültürel çeşitliliğimize ve uluslararası eğitim/kültür köprülerine etkisini nasıl değerlendirirsiniz?',
    tips: [
      'Asya, Avrupa ve Afrika’nın kesişimindeki stratejik ve medeniyetler arası geçiş noktasını vurgulayın.',
      'Anadolu’nun tarih boyunca farklı medeniyetlere ev sahipliği yapmasının çok kültürlü iletişim becerimize katkısından söz edin.',
    ],
  },
  {
    id: 'int-09',
    category: 'III',
    categoryLabel: 'Ülkeler & Yurt Dışı Eğitim',
    question: 'Başvurduğunuz ülke grubundaki eğitim yapısını ve oradaki Türk çocuklarının Türkçe öğrenirken karşılaştığı başlıca güçlükleri anlatınız.',
    tips: [
      'Avrupa’da TTK derslerinin okul çıkışı/hafta sonu ve çok yaşlı gruplarla yapıldığını; Türk okullarında ise doğrudan örgün branş eğitimi verildiğini ayırt edin.',
      'İki dilli çocuklarda kelime hazinesi darlığı, akademik Türkçe eksikliği ve motivasyon sorununa somut çözüm önerin.',
    ],
  },
  {
    id: 'int-10',
    category: 'III',
    categoryLabel: 'Ülkeler & Yurt Dışı Eğitim',
    question: 'Görev yaptığınız ülkedeki Eğitim Müşavirliği / Ataşeliği ve yerel okul yöneticileriyle iş birliğini nasıl kurarsınız?',
    tips: [
      'Misyon şefliği ve eğitim ataşeliğinin yönlendirmeleri doğrultusunda kurumsal hiyerarşiye ve yerel mevzuata tam uyumu belirtin.',
      'Yerel okul idaresiyle düzenli iletişim, ortak kültür günleri ve veli bilgilendirme toplantılarını örnekleyin.',
    ],
  },
  {
    id: 'int-11',
    category: 'III',
    categoryLabel: 'Ülkeler & Yurt Dışı Eğitim',
    question: 'MEB’in yurt dışı görevlendirmesi ile Yunus Emre Enstitüsü ve Türkiye Maarif Vakfı’nın yurt dışı faaliyetleri arasındaki temel görev alanları nelerdir?',
    tips: [
      'MEB: Bakanlıklararası Ortak Kültür Komisyonu aracılığıyla TTK dersleri ve MEB yurt dışı Türk okulları.',
      'YEE: Kültür merkezleri ve yabancılara Türkçe öğretimi. TMV: Yurt dışında örgün/yaygın Maarif okulları.',
    ],
  },
  {
    id: 'int-12',
    category: 'IV',
    categoryLabel: 'İfade & Muhakeme',
    question: 'Teknolojinin ve yapay zekânın hızla geliştiği bir dönemde yurt dışında Türkçe ve Türk Kültürü öğretimini daha etkili kılmak için neler yaparsınız?',
    tips: [
      'Dijital hikâyeleme, etkileşimli sözlükler, Türkiye’deki kardeş okullarla çevrim içi kültür buluşmaları gibi somut fikirler verin.',
      'Teknolojinin öğretmenin duygusal ve kültürel rehberliğinin yerine değil, destekçisi olarak konumlandığını belirtin.',
    ],
  },
  {
    id: 'int-13',
    category: 'IV',
    categoryLabel: 'İfade & Muhakeme',
    question: 'Bir öğrencinin velisi "Çocuğumun yerel dili daha iyi öğrenmesi için Türkçe dersine gelmesine gerek yok" derse onu nasıl ikna edersiniz?',
    tips: [
      'Bilimsel iki dillilik gerçeğini sade biçimde açıklayın: Güçlü ana dili temeli, ikinci dilin akademik başarısını da destekler.',
      'Kültürel özgüven, aile içi iletişim ve gelecekteki çok dilli kariyer avantajlarını nezaketle anlatın.',
    ],
  },
  {
    id: 'int-14',
    category: 'IV',
    categoryLabel: 'İfade & Muhakeme',
    question: 'Kendinizi, mesleki birikiminizi ve yurt dışında görev yapmak isteme motivasyonunuzu 90 saniyede özetleyiniz.',
    tips: [
      'Kronolojik özgeçmiş okumak yerine: branşınız, sahadaki güçlü yönleriniz, projeleriniz/eserleriniz (Ek-1) ve ülkeye katacağınız değer üzerine odaklanın.',
      'Ekonomik/turistik gerekçelerden değil; eğitim misyonu, kültür elçiliği ve mesleki katkı vurgusundan söz edin.',
    ],
  },
  {
    id: 'int-15',
    category: 'V',
    categoryLabel: 'Temsil & Liyakat',
    question: 'Görev yaptığınız yabancı okulda Türkiye veya Türk kültürü hakkında önyargılı ya da yanlış bir ifadeyle karşılaştığınızda tepkiniz nasıl olur?',
    tips: [
      'Savunmacı veya çatışmacı olmadan, sakin, diplomatik ve bilgiye dayalı bir üslup sergileyeceğinizi belirtin.',
      'Gerekli durumlarda eğitim ataşeliği/misyon şefliğiyle koordineli hareket etme ve kültürel etkinliklerle doğru algı oluşturma vurgusu yapın.',
    ],
  },
  {
    id: 'int-16',
    category: 'V',
    categoryLabel: 'Temsil & Liyakat',
    question: 'Yurt dışındaki bir öğretmenin "devlet memuru vakarı ve temsil yeteneği" sınıf dışında, günlük yaşamda nelere dikkat etmesini gerektirir?',
    tips: [
      'Ev sahibi ülkenin yasalarına, toplumsal kurallarına ve kültürel hassasiyetlerine özen göstermek.',
      'Siyasi/bölücü tartışmalardan uzak, tüm vatandaşlarımıza eşit mesafede kucaklayıcı ve güven veren bir duruş sergilemek.',
    ],
  },
];

export const ASSIGNMENT_GUIDES = [
  {
    title: 'Avrupa Ülkeleri — Türkçe ve Türk Kültürü (TTK) Dersleri',
    countries: 'Almanya, Fransa, Belçika, Birleşik Krallık, İsviçre vb.',
    details:
      'Atama branşı ne olursa olsun öğretmenler ağırlıklı olarak 5–16 yaş arası Türk çocuklarına Türkçe ve Türk Kültürü dersi verir. Dersler çoğunlukla okul çıkışında veya hafta sonunda, birden fazla okulda ve karma yaş gruplarında yürütülür.',
  },
  {
    title: 'MEB Yurt Dışı Türk Okulları ve Öğretim Merkezleri',
    countries: 'Azerbaycan, Özbekistan, Kırgızistan, Katar, Suudi Arabistan, Romanya, Moldova, Gürcistan vb.',
    details:
      'MEB’e bağlı anaokulu, ilkokul, ortaokul, Anadolu lisesi ve Türkiye Türkçesi öğretim merkezlerinde öğretmenler doğrudan kendi branşlarında örgün eğitim verirler.',
  },
  {
    title: 'Sözlü & Temsil Sınavına Götürülebilecekler (2027 Kılavuzu)',
    countries: 'Ankara — MEB Komisyonu & Bakanlıklararası Ortak Kültür Komisyonu',
    details:
      '2027 kılavuzuna göre adaylar bilimsel çalışmalarını, yayımlanmış kitap/makalelerini, sertifikalı kültürel eserlerini ve çalabildikleri müzik enstrümanlarını her iki sözlü aşamaya yanlarında getirebilirler. Ek-1 Öğretmen Bilgi Formu ile tutarlı bir profil sunmanız önemlidir.',
  },
];
