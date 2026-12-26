import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

import { EXAM_DOMAINS, EXAM_META } from '../js/data/examMeta.js';
import { FLASHCARDS } from '../js/data/flashcards.js';
import { STUDY_NOTES } from '../js/data/studyNotes.js';
import {
  ALL_QUESTIONS,
  QUESTIONS_BY_DOMAIN,
  MOCK_EXAM_CATALOG,
  getOfficialMockExam,
  generateOfficialExam,
  calculateWrittenScore,
  calculateThreeStageResult,
  evaluateExamSession,
  formatTimeMMSS,
} from '../js/utils/scoring.js';

test('Question bank integrity: 600 unique questions (160/160/180/100), unique IDs and stems', () => {
  assert.equal(ALL_QUESTIONS.length, 600, `Expected 600 questions, got ${ALL_QUESTIONS.length}`);
  assert.equal(QUESTIONS_BY_DOMAIN.turkce.length, 160);
  assert.equal(QUESTIONS_BY_DOMAIN.tarih.length, 160);
  assert.equal(QUESTIONS_BY_DOMAIN.egitim.length, 180);
  assert.equal(QUESTIONS_BY_DOMAIN.mevzuat.length, 100);

  const seenIds = new Set();
  const seenStems = new Set();
  const validDomains = new Set(EXAM_DOMAINS.map((d) => d.id));

  for (const q of ALL_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question id: ${q.id}`);
    seenIds.add(q.id);
    const normStem = q.stem.trim();
    assert.ok(!seenStems.has(normStem), `Duplicate stem on ${q.id}`);
    seenStems.add(normStem);
    assert.ok(validDomains.has(q.domain), `Invalid domain for ${q.id}: ${q.domain}`);
    assert.ok(normStem.length > 15, `Short/missing stem on ${q.id}`);
    assert.equal(q.options.length, 4, `Expected 4 options on ${q.id}`);
    assert.equal(new Set(q.options.map((o) => o.trim())).size, 4, `Duplicate option in ${q.id}`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `Invalid answer index on ${q.id}`);
    assert.ok(typeof q.explanation === 'string' && q.explanation.trim().length > 15, `Missing explanation on ${q.id}`);
  }
});

test('10 independent official mock exams each have exact 16/16/18/10 = 60 questions with ZERO overlap', () => {
  assert.equal(MOCK_EXAM_CATALOG.length, 10);
  const globalSeen = new Set();

  for (let num = 1; num <= 10; num += 1) {
    const exam = getOfficialMockExam(num);
    assert.equal(exam.length, EXAM_META.totalQuestions, `Deneme ${num} must have 60 questions`);

    const counts = { turkce: 0, tarih: 0, egitim: 0, mevzuat: 0 };
    for (const q of exam) {
      assert.ok(!globalSeen.has(q.id), `Question ${q.id} overlapped in Deneme ${num}`);
      globalSeen.add(q.id);
      counts[q.domain] += 1;
    }

    assert.equal(counts.turkce, 16, `Deneme ${num} Türkçe count`);
    assert.equal(counts.tarih, 16, `Deneme ${num} Tarih/Coğrafya count`);
    assert.equal(counts.egitim, 18, `Deneme ${num} Eğitim count`);
    assert.equal(counts.mevzuat, 10, `Deneme ${num} Mevzuat count`);
  }

  assert.equal(globalSeen.size, 600, 'All 10 mock exams together must cover all 600 unique questions');
});

test('Randomized Karma exam generator produces exact 60 unique questions with 16/16/18/10 distribution', () => {
  const exam = generateOfficialExam();
  assert.equal(exam.length, EXAM_META.totalQuestions);
  assert.equal(new Set(exam.map((q) => q.id)).size, 60);

  const counts = exam.reduce((acc, q) => {
    acc[q.domain] = (acc[q.domain] || 0) + 1;
    return acc;
  }, {});

  assert.equal(counts.turkce, 16);
  assert.equal(counts.tarih, 16);
  assert.equal(counts.egitim, 18);
  assert.equal(counts.mevzuat, 10);
});

test('Detailed study lessons cover all 4 categories with 18 structured textbook units', () => {
  assert.equal(STUDY_NOTES.length, 18);
  const byDomain = { turkce: 0, tarih: 0, egitim: 0, mevzuat: 0 };
  const ids = new Set();

  for (const lesson of STUDY_NOTES) {
    assert.ok(!ids.has(lesson.id), `Duplicate lesson id: ${lesson.id}`);
    ids.add(lesson.id);
    byDomain[lesson.domain] += 1;
    assert.ok(lesson.title && lesson.summary, `Missing title/summary on ${lesson.id}`);
    assert.ok(Array.isArray(lesson.objectives) && lesson.objectives.length >= 2, `Missing objectives on ${lesson.id}`);
    assert.ok(Array.isArray(lesson.sections) && lesson.sections.length >= 2, `Missing sections on ${lesson.id}`);
    assert.ok(lesson.table && lesson.table.headers.length >= 2 && lesson.table.rows.length >= 3, `Missing table on ${lesson.id}`);
    assert.ok(typeof lesson.mnemonic === 'string' && lesson.mnemonic.length > 10, `Missing mnemonic on ${lesson.id}`);
    assert.ok(typeof lesson.examTip === 'string' && lesson.examTip.length > 10, `Missing examTip on ${lesson.id}`);
  }

  assert.equal(byDomain.turkce, 4);
  assert.equal(byDomain.tarih, 4);
  assert.equal(byDomain.egitim, 6);
  assert.equal(byDomain.mevzuat, 4);
});

test('2027 MEB written score formula matches (Doğru / 60) * 100 with no wrong penalty', () => {
  assert.equal(calculateWrittenScore(36, 60), 60);
  assert.equal(calculateWrittenScore(48, 60), 80);
  assert.equal(calculateWrittenScore(51, 60), 85);
  assert.equal(calculateWrittenScore(54, 60), 90);
  assert.equal(calculateWrittenScore(60, 60), 100);
  assert.equal(calculateWrittenScore(0, 60), 0);
});

test('Three-stage score calculation enforces 60 / 60 / 70 passing thresholds', () => {
  const passCase = calculateThreeStageResult({ writtenCorrect: 48, oralScore: 80, representationScore: 84 });
  assert.equal(passCase.writtenScore, 80);
  assert.equal(passCase.myp, 80);
  assert.equal(passCase.finalScore, 82);
  assert.equal(passCase.allPassed, true);

  const repFail = calculateThreeStageResult({ writtenCorrect: 48, oralScore: 80, representationScore: 69 });
  assert.equal(repFail.mypPassed, true);
  assert.equal(repFail.repPassed, false);
  assert.equal(repFail.allPassed, false);

  const writtenFail = calculateThreeStageResult({ writtenCorrect: 35, oralScore: 90, representationScore: 90 });
  assert.equal(writtenFail.writtenPassed, false);
  assert.equal(writtenFail.allPassed, false);
});

test('evaluateExamSession categorizes correct, wrong, and blank answers accurately', () => {
  const sample = ALL_QUESTIONS.slice(0, 5);
  const answers = {
    [sample[0].id]: sample[0].answer,
    [sample[1].id]: sample[1].answer,
    [sample[2].id]: (sample[2].answer + 1) % 4,
  };
  const result = evaluateExamSession(sample, answers);
  assert.equal(result.correct, 2);
  assert.equal(result.wrong, 1);
  assert.equal(result.blank, 2);
  assert.equal(result.score, 40);
  assert.deepEqual(result.wrongIds, [sample[2].id]);
});

test('Flashcards deck covers all 4 domains with 40 unique cards', () => {
  assert.equal(FLASHCARDS.length, 40);
  const domains = new Set(FLASHCARDS.map((c) => c.domain));
  assert.equal(domains.size, 4);
  assert.equal(formatTimeMMSS(75 * 60), '75:00');
  assert.equal(formatTimeMMSS(65), '01:05');
});

test('PWA manifest, Service Worker, and all mobile/desktop icon assets exist and are valid', () => {
  const manifestPath = path.join(ROOT_DIR, 'manifest.webmanifest');
  assert.ok(fs.existsSync(manifestPath), 'manifest.webmanifest must exist');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(manifest.display, 'standalone');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 4);

  for (const entry of manifest.icons) {
    const iconFile = path.join(ROOT_DIR, entry.src.replace(/^\.\//, ''));
    assert.ok(fs.existsSync(iconFile), `Missing manifest icon: ${entry.src}`);
    assert.ok(fs.statSync(iconFile).size > 1000, `Icon file too small: ${entry.src}`);
  }

  for (const rel of [
    'sw.js',
    'favicon.ico',
    'favicon.svg',
    'icons/apple-touch-icon.png',
    'icons/apple-touch-icon-167.png',
    'icons/apple-touch-icon-152.png',
    'icons/icon-144.png',
    'icons/favicon-48.png',
    'icons/favicon-32.png',
    'icons/favicon-16.png',
  ]) {
    const full = path.join(ROOT_DIR, rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 200, `Empty/corrupt asset: ${rel}`);
  }
});
