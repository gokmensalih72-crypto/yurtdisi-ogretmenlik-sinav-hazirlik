// 2027 MEB Yurt Dışında Görevlendirilecek Öğretmenleri Seçme Sınavı Resmî Yapısı

export const EXAM_META = {
  year: 2027,
  title: 'MEB Yurt Dışında Görevlendirilecek Öğretmenleri Seçme Sınavı',
  writtenDateISO: '2027-02-07T10:00:00+03:00',
  writtenDateLabel: '7 Şubat 2027 Pazar',
  totalQuestions: 60,
  durationMinutes: 75,
  writtenPassScore: 60,
  writtenMinCorrect: 36,
  oralPassScore: 60,
  representationPassScore: 70,
  wrongPenalty: 0,
  totalTeacherQuota: 432,
  countryGroupCount: 7,
  legislationCutoff: '11 Aralık 2026',
  resultValidityYear: 2030,
};

export const EXAM_DOMAINS = [
  {
    id: 'turkce',
    code: 'I',
    name: 'Türkçe, Türk Kültürü ve Edebiyatı',
    shortName: 'Türkçe & Kültür',
    questionCount: 16,
    weightPct: 26.7,
    tagClass: 'tag-turkce',
    colorVar: 'var(--domain-turkce)',
    description:
      'Dil bilgisi, yazım ve noktalama, Türk edebiyatı dönemleri ve klasik eserler, UNESCO kültürel mirasımız, Türk kültürü (sanat, mimari, müzik, gelenekler) ve Türk düşünce tarihi.',
  },
  {
    id: 'tarih',
    code: 'II',
    name: 'Tarih ve Coğrafya',
    shortName: 'Tarih & Coğrafya',
    questionCount: 16,
    weightPct: 26.7,
    tagClass: 'tag-tarih',
    colorVar: 'var(--domain-tarih)',
    description:
      'Genel Türk Tarihi, T.C. İnkılap Tarihi ve Atatürkçülük, Türk Devletleri ve Toplulukları, Türkiye Fiziki, Beşerî ve Ekonomik Coğrafyası.',
  },
  {
    id: 'egitim',
    code: 'III',
    name: 'Eğitim Bilimleri',
    shortName: 'Eğitim Bilimleri',
    questionCount: 18,
    weightPct: 30.0,
    tagClass: 'tag-egitim',
    colorVar: 'var(--domain-egitim)',
    description:
      '2027 kılavuzunda en yüksek ağırlığa sahip bölüm: Sınıf yönetimi, ölçme ve değerlendirme, öğretim ilke ve yöntemleri, rehberlik ve özel eğitim, gelişim ve öğrenme psikolojisi, kültürel diplomasi.',
  },
  {
    id: 'mevzuat',
    code: 'IV',
    name: 'Mevzuat ve Genel Kültür',
    shortName: 'Mevzuat & G. Kültür',
    questionCount: 10,
    weightPct: 16.7,
    tagClass: 'tag-mevzuat',
    colorVar: 'var(--domain-mevzuat)',
    description:
      '2003/5753 sayılı Bakanlar Kurulu Kararı, 657 sayılı Devlet Memurları Kanunu’nun ilgili hükümleri, 1 sayılı Cumhurbaşkanlığı Kararnamesi’nin MEB bölümü ve güncel genel kültür.',
  },
];

export const EXAM_TIMELINE = [
  {
    stage: '1. Aşama — Yazılı',
    date: '7 Şubat 2027',
    title: 'Mesleki Yeterlilik Yazılı Sınavı',
    detail: '81 il e-Sınav merkezinde 60 soru, 75 dakika. Baraj 60 puan (36 doğru). Kontenjanın 3 katı sözlüye çağrılır.',
    primary: true,
  },
  {
    stage: '2. Aşama — Sözlü',
    date: '29 Mart – 9 Nisan 2027',
    title: 'Mesleki Yeterlilik Sözlü Sınavı',
    detail: 'Ankara’da MEB komisyonunca yapılır. Baraj 60 puan. Yazılı + Sözlü ortalamasıyla kontenjanın 2 katı Temsil sınavına geçer.',
    primary: false,
  },
  {
    stage: '3. Aşama — Komisyon',
    date: '3 – 14 Mayıs 2027',
    title: 'Temsil Yeteneği Sınavı',
    detail: 'Bakanlıklararası Ortak Kültür Komisyonu yapar. Baraj 70 puan. Nihai başarı puanı = (MYP + Temsil) / 2.',
    primary: false,
  },
];

export const ELIGIBILITY_CHECKS = [
  {
    id: 'citizen',
    label: 'Türkiye Cumhuriyeti vatandaşıyım.',
    detail: '2003/5753 sayılı Karar ve 2027 kılavuzunun temel başvuru şartıdır.',
  },
  {
    id: 'service',
    label: 'Son başvuru günü itibarıyla MEB kadrolarında Eğitim ve Öğretim Hizmetleri Sınıfında en az 5 yıl fiilî hizmetim var (kadrolu).',
    detail: 'Vekil ve hâlen sözleşmeli statüde görev yapan öğretmenler başvuru kapsamı dışındadır.',
  },
  {
    id: 'field',
    label: 'En az ön lisans/lisans mezunuyum ve atamaya esas alanım başvuracağım ülke grubunda yer alıyor.',
    detail: 'B1–B7 ülke grupları arasında alan ve dil şartı farklılık gösterir.',
  },
  {
    id: 'discipline',
    label: 'Son 10 yıl içinde uyarma ve kınama dışında herhangi bir disiplin cezası almadım.',
    detail: 'Aylıktan kesme, kademe ilerlemesinin durdurulması veya daha ağır cezalar başvuruya engeldir.',
  },
  {
    id: 'return_wait',
    label: 'Daha önce Komisyonca yurt dışında görevlendirildiysem, dönüşten sonra yurt içinde en az 2 yıl çalıştım (veya ilk kez başvuruyorum).',
    detail: 'Yurt dışı görevi sonrası yeniden başvurabilmek için en az 2 yıl yurt içi çalışma şartı aranır.',
  },
  {
    id: 'no_waiver',
    label: 'Son 3 yıl içinde yurt dışı görevlendirme hakkından feragat etmedim ve göreve engel sağlık/askerlik/adli durumum yok.',
    detail: 'Görevlendirmeye hak kazandıktan sonra vazgeçenlerin başvuruları 3 yıl süreyle kabul edilmez.',
  },
];

export const TIE_BREAKER_RULES = [
  'Doktora derecesine sahip olmak',
  'Yüksek lisans derecesine sahip olmak',
  'Bakanlıklararası Ortak Kültür Komisyonu marifetiyle yurt dışında ilk defa görevlendirilecek olmak',
  'Mesleki kıdemin daha fazla olması',
];
