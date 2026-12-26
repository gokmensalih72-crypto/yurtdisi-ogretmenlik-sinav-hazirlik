// Bölüm I: Türkçe, Türk Kültürü ve Edebiyatı — Ders Notları (4 Kapsamlı Ünite)

export const NOTES_TURKCE = [
  {
    id: 'note-tr-1',
    domain: 'turkce',
    title: 'Türkçe Dil Bilgisi, Yazım Kuralları ve Noktalama Altın Rehberi',
    readMinutes: 8,
    summary:
      'MEB Yurt Dışı Öğretmenlik Sınavı’nda Türkçe dil bilgisi, TDK Yazım Kılavuzu kuralları, noktalama işaretleri ve anlatım bozukluklarından gelen soruları hatasız çözmek için temel ilkeler, istisnalar ve hızlı ayrım stratejileri.',
    objectives: [
      'Ses olaylarını, yapım-çekim eklerini, fiilimsileri ve çatı özelliklerini örnekler üzerinden ayırt edebilmek',
      'Cümle ögelerinde tamlamaları bölmeden öge bulabilmek ve cümle türlerini sınıflandırabilmek',
      'TDK Yazım Kılavuzu’nun en sık sorulan büyük harf, kısaltma, sayı, ki/de/mi ve birleşik sözcük kurallarını uygulayabilmek',
      'Virgül, noktalı virgül, iki nokta, üç nokta ve kesme işaretinin kritik kullanımları ile anlatım bozukluklarını tespit edebilmek',
    ],
    sections: [
      {
        heading: '1. Ses Bilgisi, Ekler ve Fiilimsiler',
        body: 'Türkçe sondan eklemeli bir dildir; kök ve ek birleşmelerinde ünsüz benzeşmesi, ünsüz yumuşaması, ünlü düşmesi ve ünlü daralması gibi ses olayları görülür. Fiilimsiler (eylemsiler) fiil kök veya gövdelerine gelen özel yapım ekleriyle kurulur, kip ve kişi eki almazlar ancak cümlede yan cümlecik kurarlar.',
        points: [
          'Ünsüz benzeşmesi (Fıstıkçı Şahap: f, s, t, k, ç, ş, h, p + c, d, g → ç, t, k): yap-dık > yaptık; ünsüz yumuşaması (p, ç, t, k → b, c, d, g/ğ): yaptık-ı > yaptığı (her iki olay bir arada!).',
          'Ünlü daralması yalnızca "a, e" ile biten fiillere "-yor" geldiğinde (bekle-yor > bekliyor) ve "de-, ye-, ne-" sözcüklerinde "y" kaynaştırmasıyla (diyor, yiyor, niye) oluşur.',
          'İsim-fiil ekleri (-ma, -ış, -mak) kalıcı nesne adı yaptığında fiilimsi özelliğini kaybeder (dolma, ekmek, dondurma, çakmak).',
          'Sıfat-fiil (-an, -ası, -mez, -ar, -dik, -ecek, -miş) nitelediği ad düşerse adlaşır (sınava girenler); zarf-fiil (-ken, -alı, -ıp, -arak, -dıkça, -madan, -ınca vb.) cümleye zaman veya durum anlamı katar.',
          'Fiilde çatı: Edilgen ve dönüşlü "-l/-n" alır; edilgende sözde özne (işi yapan belirsiz), dönüşlüde işi yapan ve etkilenen gerçek özne vardır. Oldurgan geçişsizi geçişli yapar (uç- > uçur-), ettirgen geçişlinin derecesini artırır (oku- > okut-).',
        ],
      },
      {
        heading: '2. Cümle Ögeleri ve Cümle Türleri',
        body: 'Cümle ögeleri bulunurken önce yüklem doğru tespit edilir; isim tamlamaları, sıfat tamlamaları, deyimler, ikilemeler ve birleşik fiiller asla bölünmez. Özne ve nesne soruları doğrudan yükleme yöneltilir.',
        points: [
          'Yüklemden hemen önceki öge fiil cümlelerinde vurgulanan ögedir ("mi" soru edatı varsa kendinden önceki öge vurgulanır).',
          '"-e, -de, -den" eklerini alan sözcük yer bildirirse dolaylı tümleç, zaman veya neden bildirirse zarf tümleci olur ("sıcaktan bunaldık" → zarf tümleci).',
          'Yüklemi fiilimsi olan cümleler yükleminin türüne göre isim cümlesidir ("En büyük hedefimiz başarılı olmaktır.").',
          'Yapısına göre cümleler: Tek yüklemli ve fiilimsizse basit; fiilimsi içeriyorsa girişik birleşik; virgülle/noktalı virgülle bağlanmışsa sıralı (öge ortaksa bağımlı sıralı); bağlaçla bağlanmışsa bağlı cümledir.',
        ],
      },
      {
        heading: '3. TDK Yazım Kılavuzu: En Sık Sorulan Kurallar',
        body: 'Sınav sorularında yazım yanlışları çoğunlukla "de/da, ki, mi" yazımı, büyük harfler, kısaltmalara gelen ekler, sayıların yazımı ve yardımcı fiilli birleşik eylemler üzerinden yoklanır.',
        points: [
          'Kalıplaşmış "sanki, oysaki, mademki, belki, hâlbuki, çünkü, meğerki, illaki" sözcüklerinde "ki" bitişik; diğer bağlaç "ki"ler ayrı yazılır.',
          'Büyük harfli kısaltmalara gelen ekler son harfin okunuşuna göre getirilir: TDK’nin, MEB’in, THY’nin, TBMM’ye ("TDK’nın", "THY’nın" YANLIŞ!).',
          'Üleştirme sayıları rakamla değil yazıyla yazılır: ikişer, beşer ("2’şer", "5’er" YANLIŞ!). İkilemeler her zaman ayrı yazılır: el ele, art arda, baş başa, yan yana.',
          'Özel ada dâhil olmayan "il, ilçe, belde, köy" küçük (Konya ili, Ürgüp ilçesi); dağ, deniz, göl, ırmak, boğaz büyük yazılır (Van Gölü, Ağrı Dağı).',
          'Yardımcı fiille (et-, ol-) kurulan birleşik fiillerde ses düşmesi veya türemesi varsa bitişik (kaybolmak, hissetmek, seyretmek), yoksa ayrı yazılır (arz etmek, fark etmek, terk etmek).',
          '"Şey" her zaman ayrı (her şey, hiçbir şey); "yurt dışı, yurt içi, hafta sonu, pek çok, herhangi bir" ayrı; "hiçbir, biraz, birkaç, birçok, olağanüstü" bitişik yazılır.',
        ],
      },
      {
        heading: '4. Noktalama İşaretleri ve Anlatım Bozuklukları',
        body: 'Noktalama soruları özellikle virgülün yasaklı yerleri, noktalı virgül ile iki nokta farkı ve kesme işareti istisnalarına odaklanır. Anlatım bozuklukları ise anlam (gereksiz sözcük, çelişki, yanlış anlamda sözcük, mantık hatası) ve dil bilgisi (özne-yüklem uyumu, öge eksikliği, tamlama ve çatı hatası) olarak iki ana grupta incelenir.',
        points: [
          'Virgül KULLANILMAZ: Tek zarf-fiil ekinden sonra, "ve/veya/yahut/hem...hem/ya...ya" bağlaçlarından önce-sonra, "-sa/-se" şart ekinden sonra ve tamlama arasına.',
          'Noktalı virgül (;), cümlede virgül varsa tür/takımları ayırmak veya ögeleri arasında virgül bulunan sıralı cümleleri bağlamak için kullanılır.',
          'İki noktadan (:) sonra tam cümle gelirse büyük harf, yalnızca örnekler sıralanırsa küçük harf kullanılır.',
          'Kurum, kuruluş, kurul adlarına gelen ekler kesme işaretiyle AYRILMAZ (Millî Eğitim Bakanlığına, Türk Dil Kurumundan); "Avrupa Birliği’ne" istisnadır. Özel ad + yapım eki + çekim ekinde de kesme kullanılmaz (Türkçenin, İstanbullular).',
          'Cansız/insan dışı çoğul öznelerde yüklem tekil olur ("Evraklar yere dağıldı", "dağıldılar" yanlış); ortak yüklem farklı nesne/tümleç istiyorsa öge eksikliği doğar.',
        ],
      },
    ],
    table: {
      title: 'Sınavda En Çok Karıştırılan Yazım ve Noktalama İkilileri',
      headers: ['Konu', 'Doğru Kullanım', 'Sık Yapılan Hata'],
      rows: [
        ['Büyük Harfli Kısaltma', 'TDK’nin / THY’nin / MEB’in', 'TDK’nın / THY’nın / MEB’nin'],
        ['Kurum Adına Ek', 'Millî Eğitim Bakanlığına', 'Millî Eğitim Bakanlığı’na'],
        ['Özel Ad + Yapım Eki', 'Türkçenin / Ankaralılar', 'Türkçe’nin / Ankara’lılar'],
        ['Üleştirme Sayısı', 'üçer, beşer, altışar', '3’er, 5’er, 6’şar'],
        ['İkilemeler', 'art arda, baş başa, el ele', 'artarda, başbaşa, elele'],
        ['Birleşik Fiil', 'arz etmek, terk etmek / hissetmek', 'arzetmek, terketmek / his etmek'],
        ['Yer Adları', 'Konya ili, Van Gölü, Anadolu’nun güneyi', 'Konya İli, Van gölü, Anadolu’nun Güneyi'],
      ],
    },
    mnemonic:
      'Bitişik yazılan "ki"ler → SOMBaHÇeMİ (Sanki, Oysaki, Mademki, Belki, Hâlbuki, Çünkü, Meğerki, İllaki). Sıfat-fiil ekleri → AnAsI MeZAr DiKeCeKMiŞ (-an, -ası, -mez, -ar, -dik, -ecek, -miş). İsim-fiil ekleri → MaYıŞMaK (-ma, -ış, -mak).',
    examTip:
      'MEB sınavlarında kesme işareti ve kısaltma tuzakları favoridir: Kurum adlarında kesme olmadığını ("Millî Eğitim Bakanlığına"), ancak "Avrupa Birliği’ne" ifadesinin istisna olduğunu ve "k" harfinin "ka" değil "ke" okunduğunu ("TDK’nin", "RTÜK’ün", "SGK’ye") mutlaka kontrol edin.',
  },
  {
    id: 'note-tr-2',
    domain: 'turkce',
    title: 'Türk Edebiyatı Dönemleri, Klasik Eserler ve Türk Dünyası Edebiyatı',
    readMinutes: 9,
    summary:
      'İslamiyet öncesi sözlü ve yazılı ürünlerden Karahanlı geçiş dönemi eserlerine, Halk ve Divan edebiyatının zirve şairlerinden Tanzimat, Millî Edebiyat, Cumhuriyet dönemine ve çağdaş Türk dünyası yazarlarına uzanan bütüncül edebiyat haritası.',
    objectives: [
      'İslamiyet öncesi sözlü ürünler, Orhun-Uygur metinleri ve Türk destanlarını dönemlerine göre eşleştirebilmek',
      'Geçiş dönemi eserlerini (Kutadgu Bilig, Divanü Lügati’t-Türk, Atabetü’l-Hakayık, Divan-ı Hikmet) ve Dede Korkut’u ayırt edebilmek',
      'Halk edebiyatı (Anonim, Âşık, Tekke) ile Divan edebiyatı nazım biçimlerini ve başlıca şairlerini özellikleriyle tanıyabilmek',
      'Tanzimat’tan Cumhuriyet’e edebî toplulukları, "ilk" eserleri ve Türk dünyası edebiyatının önde gelen kalemlerini kavrayabilmek',
    ],
    sections: [
      {
        heading: '1. İslamiyet Öncesi ve Geçiş Dönemi (11–12. Yüzyıl)',
        body: 'İslamiyet öncesi sözlü gelenek; sığır (av), şölen (ziyafet) ve yuğ (yas) törenleri etrafında şekillenmiştir. Yazılı edebiyat ise 8. yüzyılda dikilen Göktürk (Orhun) Yazıtlarıyla başlar; 11–12. yüzyılda Karahanlı sahasında İslami kültürle Türk dilini buluşturan dört temel geçiş eseri verilir.',
        points: [
          'Sözlü ürünler: Koşuk (lirik şiir), Sagu (ağıt — Alp Er Tunga Sagusu), Sav (atasözü), Destan (Saka: Alp Er Tunga, Şu; Hun: Oğuz Kağan, Attila; Göktürk: Bozkurt, Ergenekon; Uygur: Türeyiş, Göç).',
          'Göktürk (Orhun) Yazıtları: Tonyukuk, Kül Tigin (732) ve Bilge Kağan (735) anıtları; yazarı Yollug Tigin; 1893’te Danimarkalı Vilhelm Thomsen çözdü.',
          'Uygur Metinleri: Altun Yaruk, Sekiz Yükmek, Kalyanamkara ve Papamkara (İyi ve Kötü Prens); ayrıca Göktürk alfabesiyle yazılmış fal kitabı Irk Bitig.',
          'Karahanlı Dörtlüsü: Kutadgu Bilig (Yusuf Has Hacib — ilk siyasetname ve mesnevi), Divanü Lügati’t-Türk (Kaşgarlı Mahmud — ilk sözlük ve Türk dünyası haritası), Atabetü’l-Hakayık (Edip Ahmet Yükneki), Divan-ı Hikmet (Hoca Ahmet Yesevi).',
          'Dede Korkut Hikâyeleri (15. yy’da yazıya geçirildi): Oğuz Türklerinin yaşamını nazım-nesir karışık anlatan, destandan halk hikâyesine geçiş şaheseri (2018 UNESCO SOKÜM).',
        ],
      },
      {
        heading: '2. Halk Edebiyatı ve Divan Edebiyatı Zirveleri',
        body: 'Halk edebiyatı hece ölçüsü, dörtlük birimi ve sade Türkçe ile halkın sesini yansıtırken; Divan edebiyatı aruz ölçüsü, beyit birimi ve yüksek söz sanatlarıyla saray ve medrese çevresinde klasik bir estetik oluşturmuştur.',
        points: [
          'Halk Edebiyatı kolları: Anonim (mani, türkü, ninni, ağıt), Âşık tarzı (koşma, semai, varsağı, destan — Karacaoğlan, Köroğlu, Dadaloğlu, Âşık Veysel), Tekke-Tasavvuf (ilahi, nefes, deme, şathiye — Yunus Emre, Hacı Bektaş-ı Veli, Pir Sultan Abdal, Kaygusuz Abdal).',
          'Yunus Emre (13. yy): Divan ve aruzla yazılmış öğüt mesnevisi Risaletü’n-Nushiyye. Mevlana (13. yy): Mesnevi, Divan-ı Kebir, Fihi Ma Fih.',
          'Çağatay sahası: Ali Şir Nevai (15. yy) — Türkçenin Farsçadan üstünlüğünü savunan "Muhakemetü’l-Lügateyn" ve ilk şairler tezkiresi "Mecalisü’n-Nefais".',
          'Divan ustaları: Fuzuli (16. yy — Su Kasidesi, Leyla ile Mecnun, Şikâyetname), Baki (16. yy — Sultanü’ş-Şuara, Kanuni Mersiyesi), Nef’i (17. yy — kaside ve hiciv, Siham-ı Kaza), Nabi (17. yy — hikemi tarz, Hayriyye), Nedim (18. yy — Lale Devri, şarkı, mahallîleşme), Şeyh Galip (18. yy — Sebk-i Hindi, Hüsn ü Aşk).',
        ],
      },
      {
        heading: '3. Tanzimat’tan Cumhuriyet’e Modern Türk Edebiyatı',
        body: '1860’ta Tercüman-ı Ahval’in yayımlanmasıyla Batılı türler (roman, modern hikâye, tiyatro, makale, eleştiri) edebiyatımıza girdi. 1911’de Genç Kalemler dergisindeki "Yeni Lisan" makalesi dili sadeleştirerek Millî Edebiyatı başlattı; Cumhuriyet dönemi ise Anadolu’yu, bireyin iç dünyasını ve yeni şiir akımlarını merkeze aldı.',
        points: [
          'Tanzimat İlkleri: Şinasi (ilk özel gazete Tercüman-ı Ahval, ilk yerli tiyatro Şair Evlenmesi), Namık Kemal (sahnelenen ilk tiyatro Vatan yahut Silistre, ilk edebî roman İntibah, ilk tarihî roman Cezmi), Şemsettin Sami (ilk yerli roman Taaşşuk-ı Talat ve Fitnat, Kamus-ı Türki), Recaizade Mahmut Ekrem (ilk realist roman Araba Sevdası), Nabizade Nazım (ilk köy romanı Karabibik).',
          'Servetifünun & Fecriati: Halit Ziya Uşaklıgil (Mai ve Siyah, Aşk-ı Memnu), Mehmet Rauf (ilk psikolojik roman Eylül), Tevfik Fikret (Rübab-ı Şikeste, Şermin); Fecriati’nin simgesi Ahmet Haşim (Piyale, Göl Saatleri).',
          'Millî Edebiyat & Bağımsızlar: Ömer Seyfettin, Ziya Gökalp, Ali Canip Yöntem; roman ustaları Yakup Kadri (Yaban, Kiralık Konak), Halide Edip (Ateşten Gömlek, Sinekli Bakkal), Reşat Nuri (Çalıkuşu, Yaprak Dökümü); bağımsız zirveler Mehmet Akif Ersoy (Safahat — İstiklal Marşı hariç) ve Yahya Kemal Beyatlı (Kendi Gök Kubbemiz).',
          'Cumhuriyet Şiiri, Romanı ve Tiyatrosu: Beş Hececiler (Faruk Nafiz Çamlıbel — Han Duvarları), Garip/I. Yeni (Orhan Veli, Melih Cevdet, Oktay Rifat), İkinci Yeni (Cemal Süreya, Turgut Uyar, Edip Cansever), Ahmet Hamdi Tanpınar (Huzur, Saatleri Ayarlama Enstitüsü, Beş Şehir), Peyami Safa (Dokuzuncu Hariciye Koğuşu), Tarık Buğra (Küçük Ağa), Yaşar Kemal (İnce Memed), Sait Faik (durum öyküsü), Haldun Taner (ilk epik tiyatro Keşanlı Ali Destanı), Orhan Pamuk (2006 Nobel Edebiyat Ödülü).',
        ],
      },
      {
        heading: '4. Türk Dünyası Edebiyatı ve Ortak Hafıza',
        body: 'Yurt dışı öğretmenlik görevinde Türk dünyasının ortak edebî mirasını tanımak büyük önem taşır. Kırgızistan’dan Azerbaycan’a, Kırım’dan Kazakistan’a ve İran Azerbaycan’ına uzanan şair ve yazarlar ortak dil ve kültür köprüleri kurmuştur.',
        points: [
          'Cengiz Aytmatov (Kırgızistan): Gün Olur Asra Bedel ("mankurtlaşma" kavramı), Beyaz Gemi, Cemile, Toprak Ana.',
          'İsmail Gaspıralı (Kırım): "Tercüman" gazetesi, "Dilde, fikirde, işte birlik" ilkesi ve Usul-i Cedit eğitim reformu.',
          'Cengiz Dağcı (Kırım): Kırım Türklerinin sürgününü Türkiye Türkçesiyle anlatan Korkunç Yıllar, Yurdunu Kaybeden Adam.',
          'Bahtiyar Vahapzade (Azerbaycan): Gülüstan, Bir Ananın İki Oğlu; Ahmet Cevad (Azerbaycan Millî Marşı, Çırpınırdı Karadeniz).',
          'Muhammed Hüseyin Şehriyar (Tebriz): Heyder Baba’ya Selam; Abay Kunanbayev (Kazakistan): Kara Sözler; Mahtumkulu Firaki (Türkmenistan’ın millî şairi).',
        ],
      },
    ],
    table: {
      title: 'Türk Edebiyatı Dönemleri ve İmza Eserler Özeti',
      headers: ['Dönem / Sahne', 'Öne Çıkan Temsilciler', 'Temel Eserler / Özellikler'],
      rows: [
        ['İslamiyet Öncesi', 'Yollug Tigin, Aprın Çor Tigin', 'Orhun Yazıtları, Koşuk/Sagu/Sav, Bozkurt-Ergenekon-Göç'],
        ['Geçiş Dönemi (11–12. yy)', 'Yusuf Has Hacib, Kaşgarlı Mahmud, Edip Ahmet, Ahmet Yesevi', 'Kutadgu Bilig, Divanü Lügati’t-Türk, Atabetü’l-Hakayık, Divan-ı Hikmet'],
        ['Halk & Tasavvuf', 'Yunus Emre, Karacaoğlan, Köroğlu, Dadaloğlu, Pir Sultan, Âşık Veysel', 'Hece ölçüsü, dörtlük, sade Türkçe; Risaletü’n-Nushiyye, güzelleme, koçaklama, nefes'],
        ['Divan Edebiyatı', 'Fuzuli, Baki, Nef’i, Nabi, Nedim, Şeyh Galip', 'Aruz, beyit; Su Kasidesi, Kanuni Mersiyesi, Siham-ı Kaza, Hayriyye, Hüsn ü Aşk'],
        ['Tanzimat & Servetifünun', 'Şinasi, Namık Kemal, Şemsettin Sami, Halit Ziya, Mehmet Rauf', 'Şair Evlenmesi, Vatan yahut Silistre, Taaşşuk-ı Talat ve Fitnat, Mai ve Siyah, Eylül'],
        ['Millî Edebiyat & Cumhuriyet', 'Ömer Seyfettin, Yakup Kadri, M. Akif, Y. Kemal, Tanpınar, Orhan Veli', 'Yeni Lisan, Yaban, Safahat, Kendi Gök Kubbemiz, Huzur, Garip, Keşanlı Ali Destanı'],
      ],
    },
    mnemonic:
      'Garip (I. Yeni) şairleri → OMO (Orhan Veli, Melih Cevdet Anday, Oktay Rifat). Beş Hececiler → FEYOH (Faruk Nafiz, Enis Behiç, Yusuf Ziya, Orhan Seyfi, Halit Fahri). Aruz hiç kullanmayan iki büyük Halk şairi → KaPi (Karacaoğlan, Pir Sultan Abdal — ayrıca Köroğlu ve Dadaloğlu da yalnızca hece kullanmıştır).',
    examTip:
      'Sınavlarda sıkça "ilkler" karıştırılır: İlk yerli roman "Taaşşuk-ı Talat ve Fitnat" (Şemsettin Sami), ilk edebî roman "İntibah" (Namık Kemal), ilk realist roman "Araba Sevdası" (Recaizade), ilk psikolojik roman "Eylül" (Mehmet Rauf), ilk köy romanı "Karabibik" (Nabizade Nazım) ayrımını net tutun.',
  },
  {
    id: 'note-tr-3',
    domain: 'turkce',
    title: 'Türk Kültürü, Geleneksel Sanatlar, Mimari ve UNESCO Mirasımız',
    readMinutes: 8,
    summary:
      'Geleneksel Türk sporlarından el sanatlarına, klasik Türk müziği ve halk tiyatrosundan Selçuklu-Osmanlı mimari şaheserlerine ve Türkiye’nin güncel UNESCO Somut ve Somut Olmayan Kültürel Miras listelerine kapsamlı bakış.',
    objectives: [
      'Geleneksel Türk el sanatları, tiyatro türleri, müzik makam-çalgıları ve bayram ritüellerini ayırt edebilmek',
      'Selçuklu ve Osmanlı mimarisinin temel yapı tiplerini (külliye, darüşşifa, kervansaray, bedesten) ve başyapıtlarını tanıyabilmek',
      'Türkiye’nin 22 UNESCO Dünya Mirası alanını (20 kültürel + 2 karma), giriş yıllarını ve güncel 2023–2025 kayıtlarını bilmek',
      'UNESCO Somut Olmayan Kültürel Miras Temsilî Listesi ile Acil Koruma Gerektiren Liste arasındaki ayrımı yapabilmek',
    ],
    sections: [
      {
        heading: '1. Geleneksel Sanatlar, Tiyatro, Müzik ve Sporlar',
        body: 'Türk kültürü, günlük yaşamı estetik ve toplumsal dayanışmayla birleştiren köklü sanat, müzik ve spor geleneklerine sahiptir. Bu unsurların önemli bir bölümü UNESCO tarafından insanlığın ortak mirası olarak tescil edilmiştir.',
        points: [
          'Kitap ve Süsleme Sanatları: Hat (hüsn-i hat — Şeyh Hamdullah "Kıbletü’l-Küttab"), Tezhip (altınlama — müzehhip), Ebru (su yüzeyi kâğıt süsleme), Minyatür (nakkaş — Matrakçı Nasuh, Levni), Çinicilik (İznik, Kütahya), Sedef Kakma, Halıcılık (Pazırık Halısı — dünyanın en eski düğümlü halısı, Türk/Gördes düğümü).',
          'Geleneksel Türk Tiyatrosu: Karagöz (gölge oyunu, hayali), Orta Oyunu (Kavuklu ve Pişekâr, palanga meydanı), Meddah (tek kişilik hikâye anlatıcısı — mendil ve asa), Köy Seyirlik Oyunları.',
          'Türk Müziği: Halk müziğinde kopuz, bağlama/saz, kemençe; klasik Türk müziğinde ney, ud, kanun, tambur; kurucu ustalar Buhurizade Mustafa Itri Efendi (Segâh Tekbir, 100 TL banknotu), Dede Efendi, Hacı Arif Bey.',
          'Geleneksel Sporlar & Bayramlar: Kırkpınar Yağlı Güreşleri (1361’den beri Edirne), Geleneksel Türk Okçuluğu, Atlı Cirit, Mangala; mevsimlik bayramlar Nevruz (21 Mart) ve Hıdırellez (5–6 Mayıs).',
        ],
      },
      {
        heading: '2. Selçuklu ve Osmanlı Mimarisi',
        body: 'Anadolu’daki Türk mimarisi, Selçuklu döneminde taş işçiliği, taç kapılar, medreseler, kervansaraylar ve darüşşifalarla zirveye ulaşmış; Osmanlı döneminde merkezî kubbeli cami ve külliye planıyla anıtsal bir klasik üslup kazanmıştır.',
        points: [
          'Selçuklu & Beylikler Başyapıtları: Divriği Ulu Camii ve Darüşşifası (Sivas, Mengücekliler, 1228–1229, Ahmet Şah & Turan Melek), Gevher Nesibe Darüşşifası (Kayseri, 1206 — tıp medresesi ve hastane), Sultanhanı Kervansarayı (Aksaray), Çifte Minareli Medrese (Erzurum), Gök Medrese (Sivas), Karatay ve İnce Minareli Medreseler (Konya).',
          'Mimar Sinan’ın Üçlü Zirvesi: Şehzade Camii (İstanbul — çıraklık), Süleymaniye Camii (İstanbul — kalfalık), Edirne Selimiye Camii ve Külliyesi (ustalık eseri, 2011 UNESCO).',
          'Klasik ve Geç Osmanlı: Sultanahmet Camii (Sedefkâr Mehmet Ağa, 6 minare, İznik çinileri), Nuruosmaniye Camii (Barok etki), Dolmabahçe Sarayı (19. yy, Balyan ailesi).',
          'Şehir Kültürü Kavramları: Külliye (cami merkezli sosyal yapılar bütünü), İmaret (aşevi), Bedesten (değerli eşya kapalı çarşısı), Arasta (aynı esnaf kolu çarşısı), Kümbet (anıt mezar).',
        ],
      },
      {
        heading: '3. Türkiye’nin UNESCO Dünya Mirası Listesi (22 Alan)',
        body: 'Türkiye’nin 2025–2026 itibarıyla UNESCO Dünya Mirası Listesi’nde 20’si kültürel, 2’si karma (hem doğal hem kültürel) olmak üzere toplam 22 alanı bulunmaktadır; yalnızca "doğal" kategoride kayıtlı bir alan henüz yoktur.',
        points: [
          'İlk Üç Kayıt (1985): Divriği Ulu Camii ve Darüşşifası (Sivas), İstanbul’un Tarihî Alanları, Göreme Millî Parkı ve Kapadokya (Nevşehir — KARMA).',
          'İki Karma Miras Alanı: Göreme Millî Parkı ve Kapadokya (1985) ile Hierapolis–Pamukkale (Denizli, 1988).',
          'Diğer Önemli Kültürel Alanlar: Hattuşa (Çorum, 1986), Nemrut Dağı (Adıyaman, 1987), Xanthos–Letoon (Antalya-Muğla, 1988), Safranbolu (Karabük, 1994), Truva (Çanakkale, 1998), Edirne Selimiye (2011), Çatalhöyük (Konya, 2012), Bursa ve Cumalıkızık (2014), Bergama (İzmir, 2014), Diyarbakır Kalesi ve Hevsel Bahçeleri (2015), Efes (İzmir, 2015), Ani (Kars, 2016), Afrodisias (Aydın, 2017), Göbeklitepe (Şanlıurfa, 2018), Arslantepe Höyüğü (Malatya, 2021).',
          'En Güncel Kayıtlar (2023–2025): Gordion (Ankara, 2023), Anadolu’nun Orta Çağ Dönemi Ahşap Hipostil Camileri (2023 — Beyşehir Eşrefoğlu, Sivrihisar Ulu, Afyonkarahisar Ulu, Kastamonu Mahmut Bey, Ankara Ahi Şerafettin/Arslanhane) ve 22. alan olarak Sardes Antik Kenti ve Bin Tepe Lidya Tümülüsleri (Manisa, 2025).',
        ],
      },
      {
        heading: '4. UNESCO Somut Olmayan Kültürel Miras (SOKÜM) Listelerimiz',
        body: 'Türkiye, 2003 UNESCO Sözleşmesi kapsamında yaşayan kültürel geleneklerini Temsilî Liste ve Acil Koruma Gerektiren Liste olmak üzere iki başlıkta tescil ettirmekte olup dünyadaki en zengin dosyalara sahip ülkeler arasındadır.',
        points: [
          'Temsilî Liste’den Öne Çıkanlar: Meddahlık (2008), Mevlevi Sema (2008), Karagöz (2009), Âşıklık (2009), Nevruz (2009/2016), Kırkpınar (2010), Semah (2010), Geleneksel Sohbet Toplantıları (2010), Keşkek (2011), Mesir Macunu (2012), Türk Kahvesi (2013), Ebru (2014), İnce Ekmek/Lavaş-Yufka (2016), Çini (2016), Hıdırellez (2017), Dede Korkut (2018), Geleneksel Türk Okçuluğu (2019), Minyatür ve Mangala (2020), Hüsn-i Hat (2021), Çay Kültürü ve Nasreddin Hoca Fıkraları (2022), Tezhip, Sedef Kakma, İftar Geleneği ve Mey/Balaban (2023).',
          'Acil Koruma Gerektiren Liste (3 Unsur): 1) Islık Dili (Giresun/Kuşköy, 2017), 2) Geleneksel Ahlat Taş İşçiliği (Bitlis, 2022), 3) Zeytin Yetiştiriciliği ile İlgili Geleneksel Bilgi, Yöntem ve Uygulamalar (2023).',
        ],
      },
    ],
    table: {
      title: '2023 Anadolu Ahşap Hipostil (Direkli) Camileri UNESCO Seri Dosyası',
      headers: ['Cami Adı', 'Bulunduğu İl / İlçe', 'Öne Çıkan Mimari Özelliği'],
      rows: [
        ['Eşrefoğlu Camii', 'Konya / Beyşehir', 'Anadolu’nun en büyük ve en iyi korunmuş ahşap direkli camisi (kar kuyulu)'],
        ['Ahi Şerafettin (Arslanhane) Camii', 'Ankara / Altındağ', 'Selçuklu ahşap direkleri ve çini mozaik mihrabıyla ünlü'],
        ['Sivrihisar Ulu Camii', 'Eskişehir / Sivrihisar', '67 ahşap direği ve ceviz ağacından kündekâri minberiyle dikkat çeker'],
        ['Afyonkarahisar Ulu Camii', 'Afyonkarahisar / Merkez', '40 ahşap sütunlu ("Kırk Direkli Cami") Anadolu Selçuklu mirası'],
        ['Mahmut Bey Camii', 'Kastamonu / Kasaba Köyü', 'Çivisiz ("bindirme" tekniği) ahşap tavanı ve kalemişi bezemeleriyle eşsiz'],
      ],
    },
    mnemonic:
      'Türkiye’nin 2 UNESCO Karma Mirası → KaPa (Kapadokya-Göreme & Pamukkale-Hierapolis). 2023 Ahşap Direkli 5 Cami şehirleri → KAEKA (Konya, Ankara, Eskişehir, Kastamonu, Afyonkarahisar). Acil Koruma Gerektiren 3 SOKÜM → IAZ (Islık dili, Ahlat taş işçiliği, Zeytin yetiştiriciliği).',
    examTip:
      'MEB sorularında "Somut (Dünya Mirası Listesi)" ile "Somut Olmayan Kültürel Miras" sıkça birbirine karıştırılarak çeldirici yapılır: Truva, Efes, Göbeklitepe, Selimiye, Sardes birer somut mekân/alan; Ebru, Meddahlık, Dede Korkut, Türk Kahvesi, Tezhip ise somut olmayan gelenektir.',
  },
  {
    id: 'note-tr-4',
    domain: 'turkce',
    title: 'Türk Düşünce Tarihi, Devlet Felsefesi ve Bilim-Medeniyet Şahsiyetleri',
    readMinutes: 8,
    summary:
      'Eski Türk devlet felsefesinden (Kut, Töre, Toy) Türk-İslam medeniyetinin evrensel filozoflarına, matematik-astronomi-tıp öncülerine ve Anadolu irfanını kuran düşünürlere kadar MEB sınavında mutlaka bilinmesi gereken isimler ve eserleri.',
    objectives: [
      'Eski Türk devlet felsefesinin temel kavramlarını (Kut, Töre, Toy, Cihan Hâkimiyeti) ve siyasetname geleneğini kavrayabilmek',
      'Farabi, İbn Sina, Biruni, Harezmi ve İmam Maturidi’nin dünya bilim ve düşünce tarihindeki katkılarını eşleştirebilmek',
      'Uluğ Bey, Ali Kuşçu, El-Cezeri, Piri Reis, Katip Çelebi ve Evliya Çelebi’nin başyapıtlarını tanıyabilmek',
      'Anadolu’nun sosyal ve manevi mimarları Ahmet Yesevi, Mevlana, Hacı Bektaş-ı Veli, Yunus Emre ve Ahi Evran’ın öğretilerini özetleyebilmek',
    ],
    sections: [
      {
        heading: '1. Türk Devlet Felsefesi ve Siyasetname Geleneği',
        body: 'Türk devlet anlayışı, hükümdarın keyfî iktidarını değil, "töre" adı verilen hukuk düzenini, toplumsal adaleti ve halkın refahını ("açı doyurmak, çıplağı giydirmek") esas alır. Bu gelenek İslamiyet sonrasında siyasetname eserleriyle kuramsallaşmıştır.',
        points: [
          'Temel Kavramlar: Kut (devlet yönetme yetkisinin Tanrı tarafından verilmesi), Töre (yazısız hukuk ve ahlak düzeni — hükümdar da töreye uymak zorundadır), Toy/Kurultay (danışma ve karar meclisi), Sosyal Devlet ilkesi (Orhun Yazıtları’nda Bilge Kağan’ın vurgusu).',
          'Yusuf Has Hacib (11. yy — Kutadgu Bilig): Dört sembolik karakterle ideal yönetim: Kün Togdı (Adalet/Kanun), Ay Toldı (Saadet/Devlet), Ögdülmiş (Akıl), Odgurmış (Akıbet/Kanaat).',
          'Nizamülmülk (1018–1092 — Siyasetname): Büyük Selçuklu veziri; devlet yönetim ilkelerini yazmış ve yükseköğretim modeli olan Nizamiye Medreselerini kurmuştur.',
          'Koçi Bey (17. yy): IV. Murad’a sunduğu "Koçi Bey Risalesi" ile Osmanlı kurumlarındaki bozulmaların nedenlerini ve çözüm önerilerini analiz etmiştir.',
        ],
      },
      {
        heading: '2. Türk-İslam Bilim ve Felsefe Öncüleri (9–13. Yüzyıl)',
        body: 'Orta Asya’dan Bağdat’a ve Anadolu’ya uzanan coğrafyada yetişen Türk-İslam bilginleri, mantık, tıp, cebir, astronomi, jeodezi ve mekanik alanlarında modern bilimin temellerini atmış, eserleri Latinceye çevrilerek Avrupa Rönesansı’nı etkilemiştir.',
        points: [
          'Harezmi (780–850): Bağdat Beytü’l-Hikme’de cebiri kurdu ("El-Kitabü’l-Muhtasar fi Hisabi’l-Cebr ve’l-Mukabele"); "algoritma" terimi Latince adından (Algoritmi) gelir; sıfırı ve onluk sistemi yaydı.',
          'Farabi (870–950): Batı’da "Alfarabius"; Aristoteles’i şerh ettiği için "Muallim-i Sani" (İkinci Öğretmen); ideal devleti anlattığı "El-Medinetü’l-Fazıla" ve müzik kuramı "Kitabü’l-Musiki’l-Kebir".',
          'İmam Maturidi (853–944): Semerkant merkezli Maturidilik itikadi okulunun kurucusu; "Kitabü’t-Tevhid" eserinde akıl ve vahiy (nakil) uyumunu savundu.',
          'Biruni (973–1048): Gazneli Mahmud’un "sarayımın en değerli hazinesi" dediği çok yönlü bilgin; Dünya’nın yarıçapını yüksek isabetle ölçtü ("El-Asarü’l-Bakiye", "Tahkiku ma li’l-Hind").',
          'İbn Sina (980–1037): Batı’da "Avicenna"; "El-Kanun fi’t-Tıb" (Tıbbın Kanunu) yüzyıllarca Avrupa üniversitelerinde okutuldu; felsefe ansiklopedisi "Kitabü’ş-Şifa".',
          'El-Cezeri (1136–1206): Artuklu sarayında (Cizre/Diyarbakır) sibernetik ve robotik öncüsü; "Kitabü’l-Hiyel" ve Fil Su Saati.',
        ],
      },
      {
        heading: '3. Semerkant’tan İstanbul’a Bilim, Haritacılık ve Ansiklopedizm (15–17. Yüzyıl)',
        body: 'Timurlu Rönesansı’nın Semerkant’ta yaktığı bilim meşalesi Ali Kuşçu ile İstanbul’a taşınmış; Osmanlı’nın yükseliş ve klasik dönemlerinde haritacılık, coğrafya, bibliyografya ve seyahat edebiyatında eşsiz eserler verilmiştir.',
        points: [
          'Uluğ Bey (1394–1449): Bilgin hükümdar; Semerkant Rasathanesi’ni kurdu, "Zic-i Uluğ Bey" yıldız kataloğunu hazırladı.',
          'Ali Kuşçu (1403–1474): Uluğ Bey’in öğrencisi; Fatih Sultan Mehmet’in davetiyle Ayasofya Medresesi başmüderrisi oldu, İstanbul’un enlem-boylamını hesapladı ("Risale fi’l-Fethiye").',
          'Piri Reis (1465?–1553): Amerika kıtasını gösteren 1513 Dünya Haritası (2013 UNESCO anma yılı) ve Akdeniz denizcilik rehberi "Kitab-ı Bahriye".',
          'Takiyüddin (1526–1585): III. Murad döneminde 1577’de İstanbul’da Tophane sırtlarında Osmanlı’nın ilk rasathanesini kurdu; mekanik saat ve optik çalışmaları yaptı.',
          'Katip Çelebi (1609–1657): "Hacı Halife"; 14.500 kitabı tanıtan "Keşfü’z-Zünun" ve coğrafya eseri "Cihannüma".',
          'Evliya Çelebi (1611–1682?): 50 yılı aşkın gezilerini topladığı 10 ciltlik "Seyahatname" (2013 UNESCO Dünya Belleği).',
        ],
      },
      {
        heading: '4. Anadolu İrfanı ve Sosyal Dayanışma Kurucuları',
        body: 'Anadolu’nun bir yurt ve medeniyet havzasına dönüşmesinde yalnızca askerî zaferler değil, sevgi, adalet, meslek ahlakı ve hoşgörüyü topluma nakşeden "Horasan Erenleri" ile Ahilik teşkilatı belirleyici rol oynamıştır.',
        points: [
          'Hoca Ahmet Yesevi (12. yy — "Pir-i Türkistan"): "Divan-ı Hikmet" ile Türk tasavvuf geleneğini başlattı; yetiştirdiği dervişler Anadolu’ya geldi.',
          'Ahi Evran (1171–1261): Kırşehir merkezli Ahilik teşkilatının kurucusu; esnaf ve zanaatkârları "elini, kapını, sofranı açık tut; gözünü, belini, dilini bağlı tut" ahlakıyla örgütledi ("Letaif-i Hikmet").',
          'Mevlana Celaleddin Rumi (1207–1273): Konya’da "Gel, ne olursan ol yine gel" hoşgörüsü ve "Mesnevi" ile evrensel insan sevgisini işledi.',
          'Hacı Bektaş-ı Veli (1209–1271): "Makalat" eseri, "Dört Kapı Kırk Makam" öğretisi ve "Bir olalım, iri olalım, diri olalım" ilkesiyle toplumsal birliği güçlendirdi.',
          'Yunus Emre (13–14. yy): "Yaratılanı hoş gör, Yaratandan ötürü" anlayışını arı Türkçeyle Anadolu’nun ortak diline dönüştürdü.',
        ],
      },
    ],
    table: {
      title: 'Bilim ve Düşünce Şahsiyetleri — Hızlı Eser Eşleştirme Tablosu',
      headers: ['Şahsiyet', 'Alanı / Unvanı', 'Sınavda En Sık Sorulan Eseri'],
      rows: [
        ['Harezmi', 'Matematik / Cebir & Algoritma', 'El-Kitabü’l-Muhtasar fi Hisabi’l-Cebr ve’l-Mukabele'],
        ['Farabi', 'Felsefe / Muallim-i Sani', 'El-Medinetü’l-Fazıla'],
        ['İbn Sina', 'Tıp ve Felsefe / Avicenna', 'El-Kanun fi’t-Tıb, Kitabü’ş-Şifa'],
        ['Biruni', 'Astronomi, Coğrafya, Jeodezi', 'El-Asarü’l-Bakiye, Tahkiku ma li’l-Hind'],
        ['Nizamülmülk', 'Devlet Yönetimi / Selçuklu Veziri', 'Siyasetname (Siyerü’l-Müluk)'],
        ['El-Cezeri', 'Sibernetik & Mekanik Mühendisliği', 'Kitabü’l-Hiyel (Fil Su Saati)'],
        ['Uluğ Bey', 'Astronomi / Bilgin Hükümdar', 'Zic-i Uluğ Bey (Semerkant Rasathanesi)'],
        ['Ali Kuşçu', 'Matematik & Astronomi', 'Risale fi’l-Fethiye (Ayasofya Başmüderrisi)'],
        ['Piri Reis', 'Denizcilik & Haritacılık', '1513 Dünya Haritası, Kitab-ı Bahriye'],
        ['Katip Çelebi', 'Bibliyografya & Coğrafya / Hacı Halife', 'Keşfü’z-Zünun, Cihannüma'],
      ],
    },
    mnemonic:
      'Batı’daki Latince lakaplar: Farabi → Alfarabius (Muallim-i Sani = 2. Öğretmen), İbn Sina → Avicenna (Kanun = Tıp), Harezmi → Algoritmi (Algoritma = Cebir). İki Çelebi’yi ayır: Katip Çelebi "Kitap/Kâtip" (Keşfü’z-Zünun bibliyografya + Cihannüma), Evliya Çelebi "Gezgin" (10 ciltlik Seyahatname).',
    examTip:
      'MEB sorularında "Muallim-i Sani" (Farabi), "Avicenna / El-Kanun fi’t-Tıb" (İbn Sina), "algoritma / cebir" (Harezmi), "Dünya’nın yarıçapı / sarayımın en değerli hazinesi" (Biruni) ve "İstanbul’un enlem-boylamı" (Ali Kuşçu) anahtar kelimeleri doğrudan doğru cevabı işaret eder.',
  },
];
