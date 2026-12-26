// Bölüm III: Eğitim Bilimleri (Sınavda 18 soru — 2027 en yüksek ağırlıklı bölüm — Havuz: 24 soru)

export const QUESTIONS_EGITIM = [
  {
    id: 'eg-01',
    domain: 'egitim',
    subtopic: 'Sınıf Yönetimi (2027 Yeni)',
    stem: 'Sınıf içi istenmeyen bir davranış ortaya çıkmadan önce sınıf kurallarını öğrencilerle birlikte belirlemek, oturma düzenini planlamak ve ders akışını iyi organize etmek hangi sınıf yönetimi yaklaşımına örnektir?',
    options: [
      'Tepkisel yaklaşım',
      'Önlemsel (Proaktif) yaklaşım',
      'Gelişimsel yaklaşım',
      'Bütünsel yaklaşım',
    ],
    answer: 1,
    explanation:
      'Önlemsel (proaktif) yaklaşım, istenmeyen davranışları ortaya çıkmadan öngörerek kurallar, fiziksel düzen ve etkili planlama ile engellemeyi amaçlar. Tepkisel yaklaşım ise davranış oluştuktan sonra ödül/ceza ile müdahale eder.',
  },
  {
    id: 'eg-02',
    domain: 'egitim',
    subtopic: 'Sınıf Yönetimi (2027 Yeni)',
    stem: 'Ders anlatımı sırasında arka sırada fısıldaşarak arkadaşının dikkatini dağıtan bir öğrenciye öğretmenin dersi kesmeden göz teması kurması ve o sıraya doğru yaklaşması, sınıf yönetiminde hangi müdahale ilkesine uygundur?',
    options: [
      'En az müdahale (hafif ipucuyla uyarma) ilkesi',
      'Yüksek sesle herkesin önünde uyarma',
      'Doğrudan disiplin kuruluna sevk etme',
      'Görmezden gelme ve dersi erken bitirme',
    ],
    answer: 0,
    explanation:
      'Etkili sınıf yönetiminde istenmeyen davranışlara dersin akışını bozmadan en hafif basamaktan başlanarak müdahale edilir: göz teması, fiziksel yakınlaşma, sessiz işaret ve gerekirse bireysel görüşme.',
  },
  {
    id: 'eg-03',
    domain: 'egitim',
    subtopic: 'Sınıf Yönetimi — Çok Düzeyli Gruplar',
    stem: 'Yurt dışında Türkçe ve Türk Kültürü (TTK) dersinde aynı sınıfta 7 ile 13 yaş arası farklı dil düzeylerindeki öğrencilerle çalışan bir öğretmenin aşağıdaki uygulamalardan hangisini tercih etmesi pedagojik açıdan en uygundur?',
    options: [
      'Tüm öğrencilere yalnızca en küçük yaş grubunun düzeyinde tek tip etkinlik vermek',
      'Farklılaştırılmış öğretim uygulayarak istasyon veya düzey gruplarıyla esnek görevler sunmak',
      'Türkçesi zayıf öğrencileri yalnızca dinleyici olarak oturtmak',
      'Sadece ileri düzeydeki öğrencilerle yoğun dil bilgisi çalışması yapmak',
    ],
    answer: 1,
    explanation:
      'Yurt dışındaki TTK sınıfları sıklıkla çok yaşlı ve karma dil düzeylidir. Farklılaştırılmış öğretim (içerik, süreç ve ürün uyarlaması) ile istasyon/grup çalışmaları her öğrencinin gelişim düzeyine hitap eder.',
  },
  {
    id: 'eg-04',
    domain: 'egitim',
    subtopic: 'Ölçme ve Değerlendirme (2027 Yeni)',
    stem: 'Bir ölçme aracının ölçmeyi amaçladığı özelliği, başka özelliklerle karıştırmadan ve amacına uygun biçimde ölçebilme derecesine ne ad verilir?',
    options: [
      'Güvenirlik',
      'Geçerlik',
      'Kullanışlılık',
      'Duyarlılık',
    ],
    answer: 1,
    explanation:
      'Geçerlik, bir testin amaca hizmet etme derecesidir (neyi ölçmek istiyorsak onu ölçmesi). Güvenirlik ise ölçme sonuçlarının tesadüfi hatalardan arınık, tutarlı ve kararlı olmasıdır.',
  },
  {
    id: 'eg-05',
    domain: 'egitim',
    subtopic: 'Ölçme ve Değerlendirme (2027 Yeni)',
    stem: 'Bir öğretmen dönem içinde öğrencilerin öğrenme eksiklerini tespit etmek ve öğretimi buna göre yeniden düzenlemek amacıyla not verme kaygısı taşımadan kısa izleme testleri uygulamaktadır. Bu değerlendirme türü aşağıdakilerden hangisidir?',
    options: [
      'Tanılayıcı (Diagnostik) değerlendirme',
      'Biçimlendirici (Formatif) değerlendirme',
      'Düzey belirleyici (Summatif) değerlendirme',
      'Bağıl değerlendirme',
    ],
    answer: 1,
    explanation:
      'Biçimlendirici (izlemeye dönük) değerlendirme, öğretim süreci devam ederken öğrenme eksiklerini belirleyip anında dönüt-düzeltme vermek amacıyla yapılır; not/geçme-kalma amacı taşımaz.',
  },
  {
    id: 'eg-06',
    domain: 'egitim',
    subtopic: 'Ölçme ve Değerlendirme (2027 Yeni)',
    stem: 'Bir sınavda tüm öğrencilere sabit olarak 5’er puan eklenmesi durumunda ölçme işlemine karışan hata türü ve bunun geçerlik-güvenirlik üzerindeki etkisi aşağıdakilerden hangisidir?',
    options: [
      'Tesadüfi hata — Hem güvenirliği hem geçerliği düşürür',
      'Sabit hata — Güvenirliği etkilemez ancak geçerliği düşürür',
      'Sistematik hata — Güvenirliği artırır, geçerliği artırır',
      'Sabit hata — Yalnızca güvenirliği düşürür, geçerliği etkilemez',
    ],
    answer: 1,
    explanation:
      'Her ölçüme aynı miktarda karışan hata "sabit hata"dır. Sabit ve sistematik hatalar puanların tutarlılığını/sıralamasını bozmadığı için güvenirliği doğrudan düşürmez, ancak gerçek puandan sapma yarattığı için geçerliği düşürür.',
  },
  {
    id: 'eg-07',
    domain: 'egitim',
    subtopic: 'Ölçme ve Değerlendirme — Madde Analizi',
    stem: 'Çoktan seçmeli bir testteki bir maddenin madde güçlük indeksi p = 0,50 ve madde ayırt edicilik indeksi r = 0,48 olarak hesaplanmıştır. Bu madde için aşağıdaki yorumlardan hangisi doğrudur?',
    options: [
      'Çok zor ve ayırt ediciliği düşük olduğu için testten çıkarılmalıdır.',
      'Orta güçlükte ve ayırt ediciliği çok iyi nitelikte ideal bir maddedir.',
      'Çok kolay olduğu için üst ve alt grubu ayırt edememektedir.',
      'Tersine çalışan hatalı bir maddedir.',
    ],
    answer: 1,
    explanation:
      'Madde güçlük indeksi (p) 0,40–0,60 aralığında ise madde orta güçlüktedir. Ayırt edicilik indeksi (r) 0,40 ve üzeri ise çok iyi bir maddedir; testte aynen kullanılabilir.',
  },
  {
    id: 'eg-08',
    domain: 'egitim',
    subtopic: 'Ölçme ve Değerlendirme — Alternatif Araçlar',
    stem: 'Öğrencilerin bir sunum, kompozisyon veya kültürel proje performansını önceden belirlenmiş ölçütlere ve performans düzeylerine göre nesnel biçimde puanlamak için kullanılan araç aşağıdakilerden hangisidir?',
    options: [
      'Dereceli puanlama anahtarı (Rubrik)',
      'Sosyometri',
      'Anket',
      'Doğru-Yanlış testi',
    ],
    answer: 0,
    explanation:
      'Dereceli puanlama anahtarları (analitik ve bütüncül rubrikler), açık uçlu görevlerde ve performans değerlendirmelerinde puanlayıcı güvenirliğini artırır ve öğrencilere beklentileri şeffaf biçimde sunar.',
  },
  {
    id: 'eg-09',
    domain: 'egitim',
    subtopic: 'Öğretim İlke ve Yöntemleri',
    stem: 'Öğrencinin mevcut bilişsel yapısıyla yeni bilgi arasında anlamlı bağlar kurarak bilgiyi kendisinin yapılandırmasını esas alan, öğretmeni ise "rehber/kolaylaştırıcı" konumuna yerleştiren öğrenme yaklaşımı hangisidir?',
    options: [
      'Yapılandırmacılık (Constructivism)',
      'Geleneksel sunuş yaklaşımı',
      'Programlı öğretim',
      'Davranışçılık',
    ],
    answer: 0,
    explanation:
      'Yapılandırmacılık (Piaget, Vygotsky, Bruner), öğrenenin aktif katılımını, ön bilgilerle yeni yaşantıların bütünleştirilmesini ve otantik öğrenme ortamlarını merkeze alır.',
  },
  {
    id: 'eg-10',
    domain: 'egitim',
    subtopic: 'Öğretim İlke ve Yöntemleri',
    stem: 'Bir konuyu farklı bakış açılarından (beyaz: tarafsız bilgi, kırmızı: duygu, siyah: eleştirel/risk, sarı: iyimserlik, yeşil: yaratıcılık, mavi: sentez/kontrol) ele alarak öğrencilerin çok yönlü düşünmesini sağlayan teknik hangisidir?',
    options: [
      'Beyin fırtınası',
      'Altı Şapkalı Düşünme',
      'Köşelenme',
      'Akvaryum (İç çember)',
    ],
    answer: 1,
    explanation:
      'Edward de Bono tarafından geliştirilen Altı Şapkalı Düşünme tekniği, öğrencilerin tek bir bakış açısına saplanmadan sistematik, eleştirel ve yaratıcı düşünmelerini destekler.',
  },
  {
    id: 'eg-11',
    domain: 'egitim',
    subtopic: 'Öğretim İlke ve Yöntemleri',
    stem: 'Bloom’un yenilenmiş taksonomisinde bilişsel alan basamakları basitten karmaşığa doğru aşağıdakilerin hangisinde doğru sıralanmıştır?',
    options: [
      'Hatırlama – Anlama – Uygulama – Çözümleme (Analiz) – Değerlendirme – Yaratma',
      'Anlama – Hatırlama – Uygulama – Değerlendirme – Çözümleme – Yaratma',
      'Hatırlama – Uygulama – Anlama – Çözümleme – Yaratma – Değerlendirme',
      'Bilgi – Kavrama – Yaratma – Uygulama – Analiz – Değerlendirme',
    ],
    answer: 0,
    explanation:
      'Anderson ve Krathwohl (2001) tarafından yenilenen Bloom taksonomisinin altı basamağı sırasıyla: Hatırlama, Anlama, Uygulama, Çözümleme (Analiz), Değerlendirme ve Yaratma şeklindedir.',
  },
  {
    id: 'eg-12',
    domain: 'egitim',
    subtopic: 'Öğretim İlke ve Yöntemleri — Öğretim İlkeleri',
    stem: 'Yurt dışında doğup büyümüş çocuklara Türkçe öğretirken önce öğrencilerin günlük yaşamlarında karşılaştıkları yakın çevre, aile ve okul kavramlarından başlayıp daha sonra tarihî ve soyut kültür ögelerine geçmek hangi öğretim ilkeleriyle doğrudan ilgilidir?',
    options: [
      'Yakından uzağa ve somuttan soyuta ilkeleri',
      'Ekonomiklik ve güncellik ilkeleri',
      'Bilinenden bilinmeyene ve otoriteye bağlılık',
      'Bütünlük ve sadece ezbere dayalılık',
    ],
    answer: 0,
    explanation:
      'Öğretime öğrencinin doğrudan deneyimlediği yakın çevreden ve somut örneklerden başlayıp uzağa ve soyuta doğru ilerlemek anlamlı öğrenmeyi kolaylaştırır.',
  },
  {
    id: 'eg-13',
    domain: 'egitim',
    subtopic: 'Rehberlik ve Özel Eğitim (2027 Yeni)',
    stem: 'Okul rehberlik hizmetlerinin temel ilkeleri göz önüne alındığında, aşağıdaki ifadelerden hangisi yanlıştır?',
    options: [
      'Rehberlik hizmetleri tüm öğrencilere açıktır ve süreklilik gösterir.',
      'Rehberlikte gönüllülük, gizlilik ve bireyin özerkliğine saygı esastır.',
      'Rehberlik süreci öğrenci adına en doğru kararı verip ona doğrudan uygulatmayı hedefler.',
      'Rehberlik hizmetleri okul yönetimi, öğretmenler, rehber öğretmen ve velilerin iş birliğiyle yürütülür.',
    ],
    answer: 2,
    explanation:
      'Rehberlik birey adına karar vermez; bireyin kendisini tanımasını, seçenekleri görmesini ve kendi sorumluluğunu alarak sağlıklı kararlar vermesini destekler.',
  },
  {
    id: 'eg-14',
    domain: 'egitim',
    subtopic: 'Rehberlik ve Özel Eğitim (2027 Yeni)',
    stem: 'Özel eğitim ihtiyacı olan öğrencilerin akranlarıyla birlikte genel eğitim sınıflarında gerekli destek eğitim hizmetleri sağlanarak eğitim görmesini esas alan ilke ve uygulama aşağıdakilerden hangisidir?',
    options: [
      'Ayrıştırılmış eğitim',
      'Kaynaştırma / Bütünleştirme yoluyla eğitim',
      'Hızlandırma modeli',
      'Yatılı özel okul zorunluluğu',
    ],
    answer: 1,
    explanation:
      'Kaynaştırma/bütünleştirme yoluyla eğitim, özel gereksinimli öğrencilerin en az kısıtlayıcı eğitim ortamında (genel eğitim sınıflarında) BEP (Bireyselleştirilmiş Eğitim Programı) ve destek eğitim odası gibi uyarlamalarla akranlarıyla birlikte öğrenmesini amaçlar.',
  },
  {
    id: 'eg-15',
    domain: 'egitim',
    subtopic: 'Rehberlik ve Özel Eğitim (2027 Yeni)',
    stem: 'Kaynaştırma öğrencisi için okulda oluşturulan ekip tarafından öğrencinin gelişim özelliklerine göre yıllık hedeflerin, uyarlamaların ve destek hizmetlerin yazılı hâle getirildiği plan aşağıdakilerden hangisidir?',
    options: [
      'BEP (Bireyselleştirilmiş Eğitim Programı)',
      'Yıllık zümre tutanağı',
      'Okul gelişim yönetim planı',
      'Disiplin izleme çizelgesi',
    ],
    answer: 0,
    explanation:
      'BEP (Bireyselleştirilmiş Eğitim Programı), BEP Geliştirme Birimi tarafından her özel gereksinimli öğrenci için ayrı hazırlanır; öğretim hedefleri, yöntem uyarlamaları ve ölçme düzenlemelerini içerir.',
  },
  {
    id: 'eg-16',
    domain: 'egitim',
    subtopic: 'Rehberlik — İletişim Becerileri',
    stem: 'Kültürlerarası bir ortamda iki dil arasında zorlandığını ve derste konuşmaktan çekindiğini söyleyen bir öğrenciye öğretmenin "Türkçe konuşurken hata yapmaktan endişelendiğin için kendini gergin hissediyorsun, değil mi?" şeklinde yanıt vermesi hangi iletişim becerisidir?',
    options: [
      'Yargılama ve öğüt verme',
      'Empatik dinleme ve duygu yansıtma',
      'Konuyu değiştirme',
      'Sen diliyle eleştirme',
    ],
    answer: 1,
    explanation:
      'Empatik tepki ve duygu yansıtma, öğrencinin yaşadığı duyguyu anlaşıldığını hissettirerek ifade eder; iletişim engellerini (eleştirme, öğüt verme, küçümseme) önler ve psikolojik güven oluşturur.',
  },
  {
    id: 'eg-17',
    domain: 'egitim',
    subtopic: 'Gelişim Psikolojisi',
    stem: 'Jean Piaget’nin bilişsel gelişim kuramına göre 7–11 yaş aralığındaki ilkokul öğrencilerinin korunum ilkesini kazandıkları, sınıflama ve sıralama yapabildikleri ancak soyut varsayımsal düşünmede henüz zorlandıkları dönem hangisidir?',
    options: [
      'Duyusal-motor dönem',
      'İşlem öncesi dönem',
      'Somut işlemler dönemi',
      'Soyut işlemler dönemi',
    ],
    answer: 2,
    explanation:
      'Somut işlemler dönemi (7–11 yaş), çocukların mantıksal düşünmeye başladığı, korunum ve tersine çevirebilirlik ilkelerini kazandığı ancak somut deneyim ve materyallere ihtiyaç duyduğu dönemdir.',
  },
  {
    id: 'eg-18',
    domain: 'egitim',
    subtopic: 'Gelişim ve Öğrenme Psikolojisi',
    stem: 'Lev Vygotsky’nin sosyokültürel kuramında, öğrencinin tek başına yapamadığı ancak bir öğretmen veya daha yetkin bir akranın desteği (yapı iskelesi / scaffolding) ile başarabileceği gelişim aralığına ne ad verilir?',
    options: [
      'Yakınsak Gelişim Alanı (Zone of Proximal Development)',
      'Kritik Dönem',
      'Olgunlaşma Eşiği',
      'Özümseme Dengesi',
    ],
    answer: 0,
    explanation:
      'Vygotsky’ye göre etkili öğretim, öğrencinin Yakınsak Gelişim Alanı içinde rehberlik (yapı iskelesi) sunarak çocuğun zamanla bağımsız performans kazanmasını sağlar.',
  },
  {
    id: 'eg-19',
    domain: 'egitim',
    subtopic: 'Gelişim Psikolojisi — Erikson',
    stem: 'Erik Erikson’un psikososyal gelişim kuramına göre ergenlik döneminde (12–18 yaş) bireyin "Ben kimim, hangi değerlere ve kültüre aidim?" sorularına yanıt aradığı temel gelişim krizi aşağıdakilerden hangisidir?',
    options: [
      'Başarıya karşı aşağılık duygusu',
      'Kimlik kazanmaya karşı rol karmaşası',
      'Girişimciliğe karşı suçluluk',
      'Üretkenliğe karşı durgunluk',
    ],
    answer: 1,
    explanation:
      'Özellikle yurt dışında iki kültür arasında büyüyen ergenlerde "Kimlik kazanmaya karşı rol karmaşası" dönemi kritik öneme sahiptir; öğretmenin destekleyici kültürel rehberliği sağlıklı kimlik gelişimini güçlendirir.',
  },
  {
    id: 'eg-20',
    domain: 'egitim',
    subtopic: 'Öğrenme Psikolojisi',
    stem: 'Albert Bandura’nın Sosyal Öğrenme Kuramı’na göre yurt dışında görev yapan bir öğretmenin sınıfta sergilediği nazik iletişim, kültürel saygı ve Türkçeyi özenli kullanma tutumunun öğrenciler tarafından benimsenmesi hangi temel kavramla açıklanır?',
    options: [
      'Klasik koşullanma',
      'Model alma (Gözlem yoluyla öğrenme)',
      'Sönme',
      'Olumsuz pekiştirme',
    ],
    answer: 1,
    explanation:
      'Sosyal öğrenme kuramında bireyler doğrudan pekiştireç almadan da saygı duydukları ve özdeşim kurdukları modelleri gözlemleyerek davranış ve tutum kazanırlar.',
  },
  {
    id: 'eg-21',
    domain: 'egitim',
    subtopic: 'Öğrenme Psikolojisi — Pekiştirme',
    stem: 'Bir öğrencinin derse etkin katılması sonucunda hoşlanmadığı ek tekrar ödevinden muaf tutulması, edimsel koşullanmada hangi işleme örnektir?',
    options: [
      'Olumlu pekiştirme',
      'Olumsuz pekiştirme',
      'I. Tip ceza',
      'II. Tip ceza',
    ],
    answer: 1,
    explanation:
      'Olumsuz pekiştirme, istendik bir davranışın sıklığını artırmak için ortamdan istenmeyen/rahatsız edici bir uyarıcının çıkarılmasıdır. Ceza ile karıştırılmamalıdır; amaç davranışın artmasıdır.',
  },
  {
    id: 'eg-22',
    domain: 'egitim',
    subtopic: 'Kültürel Diplomasi ve Yurt Dışı Eğitim',
    stem: 'Kültürel diplomasi kavramı eğitim bağlamında değerlendirildiğinde, yurt dışında görevlendirilen MEB öğretmenlerinin üstlendiği rol en kapsamlı biçimde aşağıdakilerden hangisiyle ifade edilir?',
    options: [
      'Yalnızca resmî yazışmaları takip etmek',
      'Türk dilini, kültürünü ve değerlerini karşılıklı saygı ve kültürlerarası diyalog temelinde tanıtıp kültürel bağları güçlendirmek',
      'Görev yapılan ülkenin yerel eğitim sistemini tamamen değiştirmek',
      'Yalnızca akademik sınavlara yönelik ezber çalışması yaptırmak',
    ],
    answer: 1,
    explanation:
      'Kültürel diplomasi; dil, sanat, eğitim ve ortak değerler aracılığıyla toplumlar arasında güven, anlayış ve kalıcı kültürel köprüler kurma sürecidir. Yurt dışındaki öğretmenler bu misyonun sahadaki temsilcileridir.',
  },
  {
    id: 'eg-23',
    domain: 'egitim',
    subtopic: 'İki Dillilik ve Türkçe Öğretimi',
    stem: 'Avrupa ülkelerinde yaşayan iki dilli (bilingual) Türk çocuklarına Türkçe öğretiminde iletişimsel yaklaşımı benimseyen bir öğretmenin öncelikli odak noktası aşağıdakilerden hangisi olmalıdır?',
    options: [
      'Soyut dil bilgisi terimlerini ezberletmek',
      'Dinleme, konuşma, okuma ve yazma becerilerini gerçek yaşam bağlamları ve kültürel etkinlikler içinde bütünleşik geliştirmek',
      'Öğrencilerin ev sahibi ülkenin dilini kullanmasını tamamen yasaklamak',
      'Sadece eski metinlerden çeviri yaptırmak',
    ],
    answer: 1,
    explanation:
      'İki dilli çocuklarda dil edinimi anlamlı iletişim ortamlarında gelişir; dört temel dil becerisinin oyun, drama, hikâye anlatımı ve günlük yaşam senaryolarıyla desteklenmesi en yüksek verimi sağlar.',
  },
  {
    id: 'eg-24',
    domain: 'egitim',
    subtopic: 'Rehberlik — Çok Kültürlü Uyum',
    stem: 'Yurt dışında yeni bir ülkeye taşınan ve dil engeli nedeniyle içine kapanan bir öğrenciye destek olmak isteyen öğretmenin atması gereken ilk ve en doğru adım hangisidir?',
    options: [
      'Öğrenciyi sınıfta akranlarının önünde sürekli konuşmaya zorlamak',
      'Öğrenciyle güvenli bir bağ kurarak veli ve okul rehberlik servisiyle iş birliği içinde uyum planı oluşturmak',
      'Öğrencinin kendiliğinden alışmasını bekleyip hiçbir müdahalede bulunmamak',
      'Öğrenciyi diğer çocuklardan ayrı bir köşede tek başına çalıştırmak',
    ],
    answer: 1,
    explanation:
      'Kültürel uyum sürecinde güven ilişkisi, aile-okul iş birliği ve kademeli sosyal katılım (örneğin eşli/küçük grup etkinlikleri) öğrencinin kaygısını azaltarak sağlıklı uyumunu destekler.',
  },
];
