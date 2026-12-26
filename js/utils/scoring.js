// Pure scoring, 10-exam catalog, exam generation, and countdown utilities (2027 MEB Kılavuzu)

import { EXAM_DOMAINS, EXAM_META } from '../data/examMeta.js';
import { QUESTIONS_TURKCE } from '../data/questionsTurkce.js';
import { QUESTIONS_TURKCE_EXTRA_1 } from '../data/questionsTurkceExtra1.js';
import { QUESTIONS_TURKCE_EXTRA_2 } from '../data/questionsTurkceExtra2.js';
import { QUESTIONS_TARIH_COG } from '../data/questionsTarihCog.js';
import { QUESTIONS_TARIH_COG_EXTRA_1 } from '../data/questionsTarihCogExtra1.js';
import { QUESTIONS_TARIH_COG_EXTRA_2 } from '../data/questionsTarihCogExtra2.js';
import { QUESTIONS_EGITIM } from '../data/questionsEgitim.js';
import { QUESTIONS_EGITIM_EXTRA_1 } from '../data/questionsEgitimExtra1.js';
import { QUESTIONS_EGITIM_EXTRA_2 } from '../data/questionsEgitimExtra2.js';
import { QUESTIONS_MEVZUAT } from '../data/questionsMevzuat.js';
import { QUESTIONS_MEVZUAT_EXTRA } from '../data/questionsMevzuatExtra.js';

const TURKCE_POOL = [...QUESTIONS_TURKCE, ...QUESTIONS_TURKCE_EXTRA_1, ...QUESTIONS_TURKCE_EXTRA_2];
const TARIH_POOL = [...QUESTIONS_TARIH_COG, ...QUESTIONS_TARIH_COG_EXTRA_1, ...QUESTIONS_TARIH_COG_EXTRA_2];
const EGITIM_POOL = [...QUESTIONS_EGITIM, ...QUESTIONS_EGITIM_EXTRA_1, ...QUESTIONS_EGITIM_EXTRA_2];
const MEVZUAT_POOL = [...QUESTIONS_MEVZUAT, ...QUESTIONS_MEVZUAT_EXTRA];

export const QUESTIONS_BY_DOMAIN = {
  turkce: TURKCE_POOL,
  tarih: TARIH_POOL,
  egitim: EGITIM_POOL,
  mevzuat: MEVZUAT_POOL,
};

export const ALL_QUESTIONS = [
  ...TURKCE_POOL,
  ...TARIH_POOL,
  ...EGITIM_POOL,
  ...MEVZUAT_POOL,
];

export const MOCK_EXAM_CATALOG = [
  {
    number: 1,
    key: 'deneme-1',
    title: '2027 Başlangıç & Temel Kavramlar Denemesi',
    subtitle: 'Kılavuzun temel yapı taşları: geçiş dönemi eserleri, Millî Mücadele, proaktif sınıf yönetimi ve 2003/5753 ana maddeleri.',
  },
  {
    number: 2,
    key: 'deneme-2',
    title: 'Dil Bilgisi, İnkılap & Ölçme Odaklı Deneme',
    subtitle: 'Yazım-noktalama, Türk-İslam tarihi, ölçme hata türleri, geçerlik-güvenirlik ve 657 DMK hak-yükümlülükleri.',
  },
  {
    number: 3,
    key: 'deneme-3',
    title: 'Kültürel Miras, Coğrafya & Pedagoji Denemesi',
    subtitle: 'UNESCO mirasları, Türkiye yer şekilleri, öğretim yöntemleri, sınıf liderliği ve 1 sayılı CBK MEB teşkilatı.',
  },
  {
    number: 4,
    key: 'deneme-4',
    title: 'Türk Dünyası, Rehberlik & Mevzuat Denemesi',
    subtitle: 'Türk edebiyatı klasikleri, Türk Devletleri Teşkilatı, rehberlik ilkeleri, BEP/kaynaştırma ve izin-disiplin hükümleri.',
  },
  {
    number: 5,
    key: 'deneme-5',
    title: 'Orta Düzey Genel Tarama Denemesi I',
    subtitle: 'Anlatım bozuklukları, Osmanlı kültür-medeniyeti, madde analizi (p ve r), gelişim kuramları ve 2003/5753 mali hükümleri.',
  },
  {
    number: 6,
    key: 'deneme-6',
    title: 'Orta Düzey Genel Tarama Denemesi II',
    subtitle: 'Divan ve Halk edebiyatı, Türkiye iklimi ve su kaynakları, öğrenme kuramları, aktif teknikler ve MEB hizmet birimleri.',
  },
  {
    number: 7,
    key: 'deneme-7',
    title: 'İleri Düzey Ayırt Edici Sorular Denemesi I',
    subtitle: 'Türk düşünce tarihi, ekonomik coğrafya ve sınır kapıları, tamamlayıcı ölçme araçları ve 657 DMK disiplin zamanaşımları.',
  },
  {
    number: 8,
    key: 'deneme-8',
    title: 'İleri Düzey Ayırt Edici Sorular Denemesi II',
    subtitle: 'Cumhuriyet edebiyatı, Atatürk dönemi dış politika, çok düzeyli TTK sınıfları, özel eğitim ve 2027 kılavuz incelikleri.',
  },
  {
    number: 9,
    key: 'deneme-9',
    title: 'Sınav Provası — Yüksek Tempo Denemesi',
    subtitle: 'Türk dünyası edebiyatı ve sanatları, bölgesel kalkınma projeleri, kültürel diplomasi, iki dillilik ve güncel genel kültür.',
  },
  {
    number: 10,
    key: 'deneme-10',
    title: '2027 Final Genel Tekrar Denemesi',
    subtitle: '7 Şubat 2027 e-Sınav öncesi tüm kritik başlıklardan derlenmiş kapsamlı son prova denemesi.',
  },
];

export function shuffle(list, rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Deterministic, non-overlapping 60-question official mock exam (examNumber: 1..10).
 * Draws disjoint slices from each domain:
 * 16 Türkçe + 16 Tarih/Coğrafya + 18 Eğitim + 10 Mevzuat = 60 unique questions per exam.
 */
export function getOfficialMockExam(examNumber) {
  const idx = Math.max(1, Math.min(MOCK_EXAM_CATALOG.length, Number(examNumber) || 1)) - 1;
  const selected = [];
  for (const domain of EXAM_DOMAINS) {
    const pool = QUESTIONS_BY_DOMAIN[domain.id] || [];
    const start = idx * domain.questionCount;
    const slice = pool.slice(start, start + domain.questionCount);
    selected.push(...slice);
  }
  return selected;
}

/**
 * Generates a randomized 60-question 2027 Karma mock exam from the full 600-question pool:
 * 16 Türkçe/Kültür + 16 Tarih/Coğrafya + 18 Eğitim + 10 Mevzuat = 60 questions
 */
export function generateOfficialExam(rng = Math.random) {
  const selected = [];
  for (const domain of EXAM_DOMAINS) {
    const pool = QUESTIONS_BY_DOMAIN[domain.id] || [];
    const picked = shuffle(pool, rng).slice(0, domain.questionCount);
    selected.push(...picked);
  }
  return selected;
}

/**
 * 2027 MEB Written Exam Score Formula:
 * Score = (Correct / Total) * 100 — no penalty for wrong answers, rounded to 2 decimals.
 */
export function calculateWrittenScore(correctCount, totalCount = EXAM_META.totalQuestions) {
  if (totalCount <= 0) return 0;
  const clamped = Math.max(0, Math.min(correctCount, totalCount));
  return Math.round((clamped / totalCount) * 10000) / 100;
}

/**
 * Full 3-stage 2027 MEB Overseas Teacher Final Score Calculation
 * - Written pass >= 60
 * - Oral pass >= 60 -> MYP = (Written + Oral) / 2 (must be >= 60)
 * - Representation pass >= 70 -> Final = (MYP + Representation) / 2
 */
export function calculateThreeStageResult({ writtenCorrect, oralScore, representationScore }) {
  const writtenScore = calculateWrittenScore(writtenCorrect, EXAM_META.totalQuestions);
  const writtenPassed = writtenScore >= EXAM_META.writtenPassScore;

  const oral = Math.max(0, Math.min(100, Number(oralScore) || 0));
  const oralPassed = oral >= EXAM_META.oralPassScore;
  const myp = Math.round(((writtenScore + oral) / 2) * 100) / 100;
  const mypPassed = writtenPassed && oralPassed && myp >= EXAM_META.oralPassScore;

  const rep = Math.max(0, Math.min(100, Number(representationScore) || 0));
  const repPassed = rep >= EXAM_META.representationPassScore;
  const finalScore = Math.round(((myp + rep) / 2) * 100) / 100;

  return {
    writtenScore,
    writtenPassed,
    oralScore: oral,
    oralPassed,
    myp,
    mypPassed,
    representationScore: rep,
    repPassed,
    finalScore,
    allPassed: mypPassed && repPassed,
  };
}

export function evaluateExamSession(questions, answersMap) {
  let correct = 0;
  let wrong = 0;
  let blank = 0;

  const byDomain = {};
  for (const d of EXAM_DOMAINS) {
    byDomain[d.id] = { id: d.id, name: d.shortName, fullName: d.name, total: 0, correct: 0, wrong: 0, blank: 0 };
  }

  const wrongIds = [];
  const correctIds = [];

  for (const q of questions) {
    const selected = answersMap[q.id];
    const bucket = byDomain[q.domain];
    if (bucket) bucket.total += 1;

    if (selected === undefined || selected === null) {
      blank += 1;
      if (bucket) bucket.blank += 1;
    } else if (selected === q.answer) {
      correct += 1;
      correctIds.push(q.id);
      if (bucket) bucket.correct += 1;
    } else {
      wrong += 1;
      wrongIds.push(q.id);
      if (bucket) bucket.wrong += 1;
    }
  }

  const score = calculateWrittenScore(correct, questions.length);
  const passed = score >= EXAM_META.writtenPassScore;

  let bandLabel = 'Baraj Altı';
  if (score >= 90) bandLabel = 'Zirve Performans (90+)';
  else if (score >= 85) bandLabel = 'Güçlü Sıralama (85+)';
  else if (score >= 80) bandLabel = 'Hedef Bandı (80+)';
  else if (score >= 60) bandLabel = 'Baraj Geçildi (60+)';

  return {
    total: questions.length,
    correct,
    wrong,
    blank,
    score,
    passed,
    bandLabel,
    byDomain: Object.values(byDomain).filter((b) => b.total > 0),
    wrongIds,
    correctIds,
  };
}

export function formatTimeMMSS(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function getCountdownToWrittenExam(now = new Date()) {
  const target = new Date(EXAM_META.writtenDateISO);
  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, isPast: true };
  }
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  return { days, hours, isPast: false };
}

export function getDomainById(domainId) {
  return EXAM_DOMAINS.find((d) => d.id === domainId) || EXAM_DOMAINS[0];
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
