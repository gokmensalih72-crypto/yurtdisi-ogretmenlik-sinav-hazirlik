// 10 Bağımsız 60 Soruluk Resmî Deneme Sınavı + Karma e-Sınav Simülasyonu

import { EXAM_DOMAINS, EXAM_META } from '../data/examMeta.js';
import {
  ALL_QUESTIONS,
  MOCK_EXAM_CATALOG,
  getOfficialMockExam,
  generateOfficialExam,
  evaluateExamSession,
  formatTimeMMSS,
  getDomainById,
  escapeHtml,
} from '../utils/scoring.js';
import { icon } from '../utils/icons.js';
import { store } from '../state/store.js';

const LETTERS = ['A', 'B', 'C', 'D'];

let activeSession = null;
let timerInterval = null;
let keyHandler = null;

export function cleanupExamView() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (keyHandler) {
    window.removeEventListener('keydown', keyHandler);
    keyHandler = null;
  }
}

export function renderExamView(container, { navigate, showToast }) {
  cleanupExamView();

  if (!activeSession) {
    renderIntro(container, { navigate, showToast });
    return;
  }

  if (activeSession.finished) {
    renderReport(container, { navigate, showToast });
    return;
  }

  renderActiveExam(container, { navigate, showToast });
}

function startSession(questions, examKey, examLabel, container, ctx) {
  activeSession = {
    examKey,
    examLabel,
    questions,
    answers: {},
    flagged: new Set(),
    currentIndex: 0,
    remainingSec: EXAM_META.durationMinutes * 60,
    totalDurationSec: EXAM_META.durationMinutes * 60,
    paused: false,
    finished: false,
    summary: null,
    reviewFilter: 'all',
  };
  renderActiveExam(container, ctx);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderIntro(container, { navigate, showToast }) {
  const completedMap = store.state.completedMockExams || {};
  const completedCount = MOCK_EXAM_CATALOG.filter((m) => completedMap[m.key]).length;
  const pct = Math.round((completedCount / MOCK_EXAM_CATALOG.length) * 100);

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">81 İl MEB e-Sınav Formatı · 600 Benzersiz Soru</span>
          <h1>Mesleki Yeterlilik Yazılı Deneme Sınavları</h1>
          <p class="page-lead">
            2027 kılavuzundaki birebir soru ağırlıklarıyla (16 Türkçe/Kültür + 16 Tarih/Coğrafya + 18 Eğitim + 10 Mevzuat)
            hazırlanan <strong>10 bağımsız tam deneme sınavı</strong> ve sınırsız karma deneme modu.
          </p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-begin-official-exam">
          ${icon('shuffle')}
          <span>Karma Deneme Başlat (Rastgele 60 Soru)</span>
        </button>
      </div>

      <section class="surface stack-sm">
        <div class="row-between">
          <div>
            <strong>10 Deneme Tamamlama Durumu</strong>
            <span class="muted" style="font-size:0.84rem; margin-left:0.5rem;">Her deneme 60 benzersiz soru içerir — denemeler arası soru tekrarı yoktur.</span>
          </div>
          <span class="mono" style="font-weight:600;">${completedCount} / ${MOCK_EXAM_CATALOG.length} Deneme</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
      </section>

      <section aria-labelledby="catalog-heading">
        <div class="row-between" style="margin-bottom:0.85rem;">
          <h2 id="catalog-heading" style="margin:0;">Resmî 2027 Deneme Sınavı Serisi (Deneme 1 – 10)</h2>
          <span class="tag">60 Soru · 75 Dakika · Baraj 60 Puan</span>
        </div>

        <div class="mock-exam-grid">
          ${MOCK_EXAM_CATALOG.map((mock) => {
            const record = completedMap[mock.key];
            const isPassed = record && record.bestScore >= EXAM_META.writtenPassScore;
            const stateClass = record ? (isPassed ? 'is-passed' : 'is-attempted') : '';
            return `
              <article class="mock-exam-card ${stateClass}">
                <div class="row-between" style="align-items:flex-start;">
                  <div>
                    <span class="tag mono">Deneme ${mock.number}</span>
                    <h3 style="margin-top:0.45rem;">${escapeHtml(mock.title)}</h3>
                  </div>
                  ${
                    record
                      ? `<span class="tag ${isPassed ? 'tag-success' : 'tag-warn'} mono">En İyi: ${record.bestScore.toFixed(1)}</span>`
                      : `<span class="tag">Çözülmedi</span>`
                  }
                </div>

                <p class="muted" style="margin:0; font-size:0.84rem; line-height:1.5;">${escapeHtml(mock.subtitle)}</p>

                <div class="row-between" style="padding-top:0.4rem; border-top:1px solid var(--border-subtle);">
                  <span class="muted mono" style="font-size:0.78rem;">
                    ${record ? `${record.attempts} kez çözüldü · Son: ${record.correct}/60` : '16 TR · 16 TC · 18 EĞT · 10 MVZ'}
                  </span>
                  <button type="button" class="btn ${record ? 'btn-outline' : 'btn-secondary'} btn-sm btn-start-mock" data-mock-num="${mock.number}" id="btn-start-deneme-${mock.number}">
                    ${icon('clock')}
                    <span>${record ? 'Tekrar Çöz' : 'Başlat'}</span>
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <section class="grid-2">
        <div class="surface stack-md">
          <h2>Sınav Kuralları ve Puanlama</h2>
          <ul style="margin:0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.5rem; color:var(--text-secondary); font-size:0.9rem;">
            <li><strong>Soru Sayısı ve Süre:</strong> 60 çoktan seçmeli soru, 75 dakika (havuz toplamı: ${ALL_QUESTIONS.length} soru).</li>
            <li><strong>Puan Hesabı:</strong> Yalnızca doğru cevaplar dikkate alınır; <strong>yanlış cevap doğruyu götürmez</strong>.</li>
            <li><strong>Formül:</strong> <span class="mono">(Doğru / 60) × 100</span> — Baraj <strong>60 puan (36 doğru)</strong>.</li>
            <li><strong>Klavye Kısayolları:</strong> <span class="mono">← / →</span> soru değiştir, <span class="mono">A–D</span> şık işaretle, <span class="mono">F</span> bayrak koy.</li>
          </ul>
        </div>

        <div class="surface stack-md">
          <h2>Her Denemedeki Resmî Soru Dağılımı</h2>
          <div class="stack-sm">
            ${EXAM_DOMAINS.map(
              (d) => `
              <div class="history-row">
                <div>
                  <span class="tag ${d.tagClass}">Bölüm ${d.code}</span>
                  <div style="font-weight:600; margin-top:0.2rem; font-size:0.9rem;">${d.name}</div>
                </div>
                <span class="mono" style="font-weight:600;">${d.questionCount} Soru</span>
              </div>
            `,
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelector('#btn-begin-official-exam')?.addEventListener('click', () => {
    const questions = generateOfficialExam();
    startSession(questions, 'karma', 'Karma Deneme Sınavı', container, { navigate, showToast });
  });

  container.querySelectorAll('.btn-start-mock').forEach((btn) => {
    btn.addEventListener('click', () => {
      const num = Number(btn.dataset.mockNum);
      const mock = MOCK_EXAM_CATALOG.find((m) => m.number === num);
      const questions = getOfficialMockExam(num);
      startSession(
        questions,
        mock ? mock.key : `deneme-${num}`,
        mock ? `Deneme ${num} — ${mock.title}` : `Deneme ${num}`,
        container,
        { navigate, showToast },
      );
    });
  });
}

function renderActiveExam(container, { navigate, showToast }) {
  cleanupExamView();

  const s = activeSession;
  const q = s.questions[s.currentIndex];
  const domain = getDomainById(q.domain);
  const answeredCount = Object.keys(s.answers).length;
  const isFlagged = s.flagged.has(q.id);
  const isBookmarked = store.isBookmarked(q.id);
  const selectedOpt = s.answers[q.id];

  container.innerHTML = `
    <div class="view-enter">
      <div class="exam-topbar">
        <div class="row-wrap">
          <span class="tag tag-egitim">${escapeHtml(s.examLabel)}</span>
          <span class="exam-timer ${s.remainingSec <= 600 ? 'warning' : ''}" id="exam-timer-display">
            ${icon('clock')}
            <span id="timer-text">${formatTimeMMSS(s.remainingSec)}</span>
          </span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-pause-exam">
            ${s.paused ? 'Devam Et' : 'Duraklat'}
          </button>
          <span class="muted" style="font-size:0.86rem;">
            Yanıtlanan: <strong class="mono">${answeredCount}/${s.questions.length}</strong>
          </span>
        </div>

        <div class="row-wrap">
          <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-exam">Vazgeç</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-finish-exam">Sınavı Bitir</button>
        </div>
      </div>

      ${
        s.paused
          ? `<div class="surface stack-md" style="text-align:center; padding:3rem 1.5rem;">
              <h2>Sınav Duraklatıldı</h2>
              <p class="muted" style="margin:0;">Süre şu an işlemiyor. Hazır olduğunuzda kaldığınız sorudan devam edebilirsiniz.</p>
              <div>
                <button type="button" class="btn btn-primary" id="btn-resume-center">Sınava Devam Et</button>
              </div>
            </div>`
          : `<div class="exam-layout">
              <article class="question-card">
                <div class="question-meta">
                  <div class="row-wrap">
                    <span class="question-number">SORU ${s.currentIndex + 1} / ${s.questions.length}</span>
                    <span class="tag ${domain.tagClass}">${domain.shortName}</span>
                    <span class="muted" style="font-size:0.8rem;">${escapeHtml(q.subtopic)}</span>
                  </div>
                  <div class="row-wrap">
                    <button type="button" class="btn-ghost btn-sm" id="btn-flag-q" aria-pressed="${isFlagged}">
                      ${icon('flag')}
                      <span>${isFlagged ? 'Bayraklı' : 'Bayrak Koy'}</span>
                    </button>
                    <button type="button" class="btn-ghost btn-sm" id="btn-bookmark-q" aria-pressed="${isBookmarked}">
                      ${icon('bookmark')}
                      <span>${isBookmarked ? 'Kaydedildi' : 'Kaydet'}</span>
                    </button>
                  </div>
                </div>

                <p class="question-stem">${escapeHtml(q.stem)}</p>

                <div class="options-list" role="radiogroup" aria-label="Soru seçenekleri">
                  ${q.options
                    .map(
                      (opt, idx) => `
                    <button type="button" class="option-btn ${selectedOpt === idx ? 'selected' : ''}" data-opt="${idx}" id="exam-opt-${idx}">
                      <span class="option-letter">${LETTERS[idx]}</span>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `,
                    )
                    .join('')}
                </div>

                <div class="question-footer">
                  <div class="row-wrap">
                    <button type="button" class="btn btn-outline btn-sm" id="btn-prev-q" ${s.currentIndex === 0 ? 'disabled' : ''}>
                      ${icon('arrowLeft')}
                      <span>Önceki</span>
                    </button>
                    ${
                      selectedOpt !== undefined
                        ? `<button type="button" class="btn-ghost btn-sm" id="btn-clear-opt">Seçimi Temizle</button>`
                        : ''
                    }
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-next-q">
                    <span>${s.currentIndex === s.questions.length - 1 ? 'Sınavı Değerlendir' : 'Sonraki Soru'}</span>
                    ${icon('arrowRight')}
                  </button>
                </div>
              </article>

              <aside class="navigator-panel" aria-label="Soru haritası">
                <div class="row-between">
                  <strong style="font-size:0.88rem;">Soru Gezgini</strong>
                  <span class="muted mono" style="font-size:0.78rem;">${s.flagged.size} bayrak</span>
                </div>
                <div class="nav-grid">
                  ${s.questions
                    .map((item, idx) => {
                      const classes = ['nav-dot'];
                      if (idx === s.currentIndex) classes.push('current');
                      if (s.answers[item.id] !== undefined) classes.push('answered');
                      if (s.flagged.has(item.id)) classes.push('flagged');
                      return `<button type="button" class="${classes.join(' ')}" data-jump="${idx}" aria-label="Soru ${idx + 1}">${idx + 1}</button>`;
                    })
                    .join('')}
                </div>
                <div class="nav-legend">
                  <span class="legend-chip"><span class="legend-swatch" style="background:var(--accent-secondary);"></span>Yanıtlandı</span>
                  <span class="legend-chip"><span class="legend-swatch" style="background:var(--bg-subtle); border:1px solid var(--border-strong);"></span>Boş</span>
                  <span class="legend-chip"><span class="legend-swatch" style="background:var(--accent-gold);"></span>Bayraklı</span>
                </div>
              </aside>
            </div>`
      }
    </div>
  `;

  if (!s.paused) {
    timerInterval = setInterval(() => {
      if (!activeSession || activeSession.paused || activeSession.finished) return;
      activeSession.remainingSec -= 1;
      const timerEl = document.getElementById('timer-text');
      const wrapEl = document.getElementById('exam-timer-display');
      if (timerEl) timerEl.textContent = formatTimeMMSS(activeSession.remainingSec);
      if (wrapEl && activeSession.remainingSec <= 600) wrapEl.classList.add('warning');
      if (activeSession.remainingSec <= 0) {
        finishExam(container, { navigate, showToast }, true);
      }
    }, 1000);
  }

  const reRender = () => renderActiveExam(container, { navigate, showToast });

  container.querySelector('#btn-pause-exam')?.addEventListener('click', () => {
    s.paused = !s.paused;
    reRender();
  });
  container.querySelector('#btn-resume-center')?.addEventListener('click', () => {
    s.paused = false;
    reRender();
  });
  container.querySelector('#btn-cancel-exam')?.addEventListener('click', () => {
    if (window.confirm('Devam eden deneme sınavı iptal edilsin mi?')) {
      activeSession = null;
      cleanupExamView();
      renderIntro(container, { navigate, showToast });
    }
  });
  container.querySelector('#btn-finish-exam')?.addEventListener('click', () => {
    const unanswered = s.questions.length - Object.keys(s.answers).length;
    const msg =
      unanswered > 0
        ? `${unanswered} soruyu boş bıraktınız (yanlış doğruyu götürmez). Sınavı bitirip değerlendirmek istiyor musunuz?`
        : 'Tüm soruları yanıtladınız. Sınavı bitirip sonucunuzu görmek istiyor musunuz?';
    if (window.confirm(msg)) {
      finishExam(container, { navigate, showToast }, false);
    }
  });

  if (!s.paused) {
    container.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        s.answers[q.id] = Number(btn.dataset.opt);
        reRender();
      });
    });

    container.querySelector('#btn-clear-opt')?.addEventListener('click', () => {
      delete s.answers[q.id];
      reRender();
    });

    container.querySelector('#btn-flag-q')?.addEventListener('click', () => {
      if (s.flagged.has(q.id)) s.flagged.delete(q.id);
      else s.flagged.add(q.id);
      reRender();
    });

    container.querySelector('#btn-bookmark-q')?.addEventListener('click', () => {
      const added = store.toggleBookmark(q.id);
      showToast(added ? 'Soru kaydedildi.' : 'Soru kayıtlardan çıkarıldı.');
      reRender();
    });

    container.querySelector('#btn-prev-q')?.addEventListener('click', () => {
      if (s.currentIndex > 0) {
        s.currentIndex -= 1;
        reRender();
      }
    });

    container.querySelector('#btn-next-q')?.addEventListener('click', () => {
      if (s.currentIndex < s.questions.length - 1) {
        s.currentIndex += 1;
        reRender();
      } else if (window.confirm('Son sorudasınız. Sınavı bitirip değerlendirmek istiyor musunuz?')) {
        finishExam(container, { navigate, showToast }, false);
      }
    });

    container.querySelectorAll('.nav-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        s.currentIndex = Number(dot.dataset.jump);
        reRender();
      });
    });

    keyHandler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (k === 'arrowright' && s.currentIndex < s.questions.length - 1) {
        s.currentIndex += 1;
        reRender();
      } else if (k === 'arrowleft' && s.currentIndex > 0) {
        s.currentIndex -= 1;
        reRender();
      } else if (['a', 'b', 'c', 'd'].includes(k)) {
        s.answers[q.id] = ['a', 'b', 'c', 'd'].indexOf(k);
        reRender();
      } else if (k === 'f') {
        if (s.flagged.has(q.id)) s.flagged.delete(q.id);
        else s.flagged.add(q.id);
        reRender();
      }
    };
    window.addEventListener('keydown', keyHandler);
  }
}

function finishExam(container, { navigate, showToast }, timedOut) {
  cleanupExamView();
  const s = activeSession;
  const elapsedSec = Math.max(1, s.totalDurationSec - Math.max(0, s.remainingSec));
  const summary = evaluateExamSession(s.questions, s.answers);
  s.finished = true;
  s.summary = summary;
  s.elapsedSec = elapsedSec;
  store.recordExamResult(summary, elapsedSec, { examKey: s.examKey, examLabel: s.examLabel });
  showToast(timedOut ? 'Süre doldu! Sınavınız otomatik değerlendirildi.' : 'Sınavınız değerlendirildi ve geçmişe kaydedildi.');
  renderReport(container, { navigate, showToast });
}

function renderReport(container, { navigate, showToast }) {
  const s = activeSession;
  const sum = s.summary;

  const filteredQuestions = s.questions
    .map((q, idx) => ({ q, idx, userAns: s.answers[q.id] }))
    .filter(({ q, userAns }) => {
      if (s.reviewFilter === 'wrong') return userAns !== undefined && userAns !== q.answer;
      if (s.reviewFilter === 'blank') return userAns === undefined;
      if (s.reviewFilter === 'correct') return userAns === q.answer;
      return true;
    });

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">${escapeHtml(s.examLabel)} · Sonuç Karnesi</span>
          <h1>Performans Analizi</h1>
        </div>
        <div class="row-wrap">
          <button type="button" class="btn btn-outline" id="btn-back-home">Çalışma Merkezi</button>
          <button type="button" class="btn btn-primary" id="btn-new-exam">Tüm Denemelere Dön</button>
        </div>
      </div>

      <section class="score-hero">
        <div class="score-circle ${sum.passed ? 'passed' : 'failed'}">
          <span class="score-big">${sum.score.toFixed(1)}</span>
          <span class="score-sub">100 üzerinden</span>
        </div>
        <div class="stack-md">
          <div class="row-wrap">
            <span class="tag ${sum.passed ? 'tag-success' : 'tag-error'}">${sum.bandLabel}</span>
            <span class="tag">Geçen Süre: ${formatTimeMMSS(s.elapsedSec)}</span>
          </div>
          <p class="page-lead" style="margin:0;">
            ${
              sum.passed
                ? `Tebrikler! 60 puanlık yazılı sınav barajını (${EXAM_META.writtenMinCorrect} doğru) geçtiniz. Hatalı yaptığınız ${sum.wrong} soru otomatik olarak Yanlış Defteri’ne eklendi.`
                : `60 puanlık baraj için en az ${EXAM_META.writtenMinCorrect} doğru gerekiyor. Zayıf kalan bölümlere konu anlatımı ve konu testleriyle odaklanıp yeniden deneyebilirsiniz.`
            }
          </p>
          <div class="grid-3">
            <div class="metric-box">
              <div class="metric-value" style="color:var(--status-success);">${sum.correct}</div>
              <div class="metric-label">Doğru cevap</div>
            </div>
            <div class="metric-box">
              <div class="metric-value" style="color:var(--status-error);">${sum.wrong}</div>
              <div class="metric-label">Yanlış cevap</div>
            </div>
            <div class="metric-box">
              <div class="metric-value">${sum.blank}</div>
              <div class="metric-label">Boş bırakılan</div>
            </div>
          </div>
        </div>
      </section>

      <section class="surface stack-md">
        <h2>Bölüm Bazlı Başarı Dağılımı</h2>
        <div class="grid-2">
          ${sum.byDomain
            .map((b) => {
              const d = getDomainById(b.id);
              const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
              return `
              <div class="surface-subtle stack-sm">
                <div class="row-between">
                  <strong>${b.fullName}</strong>
                  <span class="mono" style="font-weight:600;">${b.correct}/${b.total} (%${pct})</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width:${pct}%; background:${d.colorVar};"></div>
                </div>
                <div class="muted" style="font-size:0.78rem;">${b.correct} doğru · ${b.wrong} yanlış · ${b.blank} boş</div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>

      <section class="stack-md">
        <div class="row-between">
          <h2 style="margin:0;">Soru Çözümleri ve İnceleme (${filteredQuestions.length})</h2>
          <div class="filter-bar">
            <button type="button" class="pill-btn ${s.reviewFilter === 'all' ? 'active' : ''}" data-rfilter="all">Tümü (${sum.total})</button>
            <button type="button" class="pill-btn ${s.reviewFilter === 'wrong' ? 'active' : ''}" data-rfilter="wrong">Yanlışlar (${sum.wrong})</button>
            <button type="button" class="pill-btn ${s.reviewFilter === 'blank' ? 'active' : ''}" data-rfilter="blank">Boşlar (${sum.blank})</button>
            <button type="button" class="pill-btn ${s.reviewFilter === 'correct' ? 'active' : ''}" data-rfilter="correct">Doğrular (${sum.correct})</button>
          </div>
        </div>

        <div class="stack-md">
          ${
            filteredQuestions.length === 0
              ? `<div class="surface muted">Bu filtreye uyan soru bulunmuyor.</div>`
              : filteredQuestions
                  .map(({ q, idx, userAns }) => {
                    const domain = getDomainById(q.domain);
                    const isCorrect = userAns === q.answer;
                    const isBlank = userAns === undefined;
                    return `
                    <article class="question-card">
                      <div class="question-meta">
                        <div class="row-wrap">
                          <span class="question-number">SORU ${idx + 1}</span>
                          <span class="tag ${domain.tagClass}">${domain.shortName}</span>
                          <span class="muted" style="font-size:0.8rem;">${escapeHtml(q.subtopic)}</span>
                        </div>
                        <span class="tag ${isCorrect ? 'tag-success' : isBlank ? 'tag-warn' : 'tag-error'}">
                          ${isCorrect ? 'Doğru' : isBlank ? 'Boş' : 'Yanlış'}
                        </span>
                      </div>
                      <p class="question-stem">${escapeHtml(q.stem)}</p>
                      <div class="options-list">
                        ${q.options
                          .map((opt, oi) => {
                            let cls = 'option-btn';
                            if (oi === q.answer) cls += ' correct';
                            else if (oi === userAns && userAns !== q.answer) cls += ' incorrect';
                            return `
                              <div class="${cls}">
                                <span class="option-letter">${LETTERS[oi]}</span>
                                <span>${escapeHtml(opt)}</span>
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                      <div class="explanation-box ${isCorrect ? 'is-correct' : 'is-wrong'}">
                        <strong>Açıklama:</strong> ${escapeHtml(q.explanation)}
                      </div>
                    </article>
                  `;
                  })
                  .join('')
          }
        </div>
      </section>
    </div>
  `;

  container.querySelector('#btn-back-home')?.addEventListener('click', () => {
    activeSession = null;
    navigate('home');
  });
  container.querySelector('#btn-new-exam')?.addEventListener('click', () => {
    activeSession = null;
    renderIntro(container, { navigate, showToast });
  });
  container.querySelectorAll('[data-rfilter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      s.reviewFilter = btn.dataset.rfilter;
      renderReport(container, { navigate, showToast });
    });
  });
}
