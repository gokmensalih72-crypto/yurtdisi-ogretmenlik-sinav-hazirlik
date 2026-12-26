// Sözlü Sınav & Temsil Yeteneği Mülakat Stüdyosu

import { ORAL_RUBRIC, INTERVIEW_QUESTIONS, ASSIGNMENT_GUIDES } from '../data/interviewData.js';
import { formatTimeMMSS, escapeHtml } from '../utils/scoring.js';
import { icon } from '../utils/icons.js';

const interviewState = {
  category: 'all',
  questionIndex: 0,
  showTips: false,
  timerSec: 120,
  timerRunning: false,
  rubricScores: {
    'cat-1': 16,
    'cat-2': 16,
    'cat-3': 16,
    'cat-4': 16,
    'cat-5': 17,
  },
};

let speechTimer = null;

export function cleanupInterviewView() {
  if (speechTimer) {
    clearInterval(speechTimer);
    speechTimer = null;
  }
  interviewState.timerRunning = false;
}

export function renderInterviewView(container) {
  const pool =
    interviewState.category === 'all'
      ? INTERVIEW_QUESTIONS
      : INTERVIEW_QUESTIONS.filter((q) => q.category === interviewState.category);

  if (interviewState.questionIndex >= pool.length) interviewState.questionIndex = 0;
  const activeQ = pool[interviewState.questionIndex];
  const totalSelfScore = Object.values(interviewState.rubricScores).reduce((a, b) => a + b, 0);

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">Ankara Sözlü & Temsil Aşamaları</span>
          <h1>Sözlü & Temsil Yeteneği Mülakat Stüdyosu</h1>
          <p class="page-lead">
            Mesleki Yeterlilik Sözlü Sınavı (baraj 60) ve Bakanlıklararası Ortak Kültür Komisyonu Temsil Yeteneği
            Sınavı (baraj 70) için 2 dakikalık konuşma pratiği ve 5 resmî ölçütlü öz değerlendirme.
          </p>
        </div>
      </div>

      <div class="filter-bar">
        <button type="button" class="pill-btn ${interviewState.category === 'all' ? 'active' : ''}" data-icat="all">
          Tüm Ölçütler (${INTERVIEW_QUESTIONS.length})
        </button>
        ${ORAL_RUBRIC.map(
          (r) => `
          <button type="button" class="pill-btn ${interviewState.category === r.code ? 'active' : ''}" data-icat="${r.code}">
            ${r.code}. Ölçüt
          </button>
        `,
        ).join('')}
      </div>

      <section class="interview-card stack-md">
        <div class="row-between">
          <div class="row-wrap">
            <span class="tag tag-egitim">Ölçüt ${activeQ.category} · ${escapeHtml(activeQ.categoryLabel)}</span>
            <span class="muted mono" style="font-size:0.82rem;">Soru ${interviewState.questionIndex + 1} / ${pool.length}</span>
          </div>

          <div class="row-wrap">
            <span class="exam-timer ${interviewState.timerSec <= 20 ? 'warning' : ''}" id="speech-timer-display">
              ${icon('clock')}
              <span id="speech-timer-val">${formatTimeMMSS(interviewState.timerSec)}</span>
            </span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-speech-toggle">
              ${interviewState.timerRunning ? 'Durdur' : '2 Dk Başlat'}
            </button>
            <button type="button" class="btn-ghost btn-sm" id="btn-speech-reset">Sıfırla</button>
          </div>
        </div>

        <div class="interview-question-text">${escapeHtml(activeQ.question)}</div>

        <div class="row-between">
          <button type="button" class="btn btn-outline btn-sm" id="btn-toggle-tips">
            ${interviewState.showTips ? 'Konuşma İpuçlarını Gizle' : 'Konuşma İpuçlarını Göster'}
          </button>

          <div class="row-wrap">
            <button type="button" class="btn btn-outline btn-sm" id="btn-int-prev">
              ${icon('arrowLeft')}
              <span>Önceki</span>
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-int-random">
              ${icon('shuffle')}
              <span>Rastgele Çek</span>
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-int-next">
              <span>Sonraki Soru</span>
              ${icon('arrowRight')}
            </button>
          </div>
        </div>

        ${
          interviewState.showTips
            ? `<div class="explanation-box">
                <strong>Komisyon Beklentisi & Anahtar Noktalar:</strong>
                <ul style="margin:0.45rem 0 0; padding-left:1.2rem; display:flex; flex-direction:column; gap:0.35rem;">
                  ${activeQ.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
      </section>

      <section class="grid-2">
        <div class="surface stack-md">
          <div class="row-between">
            <div>
              <h2 style="margin:0;">5 Resmî Ölçüt Öz Değerlendirme</h2>
              <p class="muted" style="font-size:0.82rem; margin:0.2rem 0 0;">Her iki sözlü sınavda da 5 bölüm × 20 puan = 100 puan uygulanır.</p>
            </div>
            <span class="tag ${totalSelfScore >= 70 ? 'tag-success' : totalSelfScore >= 60 ? 'tag-warn' : 'tag-error'} mono" id="self-score-badge">
              ${totalSelfScore} / 100
            </span>
          </div>

          <div>
            ${ORAL_RUBRIC.map((r) => {
              const val = interviewState.rubricScores[r.id];
              return `
                <div class="rubric-slider-row">
                  <div>
                    <div style="font-weight:600; font-size:0.88rem;">${r.code}. ${escapeHtml(r.title)}</div>
                    <div class="muted" style="font-size:0.76rem;">${escapeHtml(r.scope)}</div>
                  </div>
                  <input type="range" min="0" max="20" value="${val}" data-rubric="${r.id}" aria-label="${escapeHtml(r.title)} puanı">
                  <span class="mono" style="text-align:right; font-weight:600;" id="val-${r.id}">${val}/20</span>
                </div>
              `;
            }).join('')}
          </div>

          <div class="row-wrap" style="font-size:0.84rem;" id="self-score-verdict">
            ${getSelfVerdictHtml(totalSelfScore)}
          </div>
        </div>

        <div class="surface stack-md">
          <h2 style="margin:0;">Yurt Dışı Görev Türleri & Mülakat Hazırlığı</h2>
          <div class="stack-md">
            ${ASSIGNMENT_GUIDES.map(
              (g) => `
              <div class="surface-subtle stack-sm">
                <div style="font-weight:600; font-size:0.93rem;">${escapeHtml(g.title)}</div>
                <div class="muted" style="font-size:0.78rem;">${escapeHtml(g.countries)}</div>
                <p style="margin:0; font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(g.details)}</p>
              </div>
            `,
            ).join('')}
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelectorAll('[data-icat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      interviewState.category = btn.dataset.icat;
      interviewState.questionIndex = 0;
      interviewState.showTips = false;
      renderInterviewView(container);
    });
  });

  container.querySelector('#btn-toggle-tips')?.addEventListener('click', () => {
    interviewState.showTips = !interviewState.showTips;
    renderInterviewView(container);
  });

  container.querySelector('#btn-int-prev')?.addEventListener('click', () => {
    interviewState.questionIndex = (interviewState.questionIndex - 1 + pool.length) % pool.length;
    interviewState.showTips = false;
    renderInterviewView(container);
  });

  container.querySelector('#btn-int-next')?.addEventListener('click', () => {
    interviewState.questionIndex = (interviewState.questionIndex + 1) % pool.length;
    interviewState.showTips = false;
    renderInterviewView(container);
  });

  container.querySelector('#btn-int-random')?.addEventListener('click', () => {
    interviewState.questionIndex = Math.floor(Math.random() * pool.length);
    interviewState.showTips = false;
    renderInterviewView(container);
  });

  container.querySelector('#btn-speech-toggle')?.addEventListener('click', () => {
    if (interviewState.timerRunning) {
      cleanupInterviewView();
      renderInterviewView(container);
    } else {
      if (interviewState.timerSec <= 0) interviewState.timerSec = 120;
      interviewState.timerRunning = true;
      renderInterviewView(container);
      speechTimer = setInterval(() => {
        interviewState.timerSec -= 1;
        const valEl = document.getElementById('speech-timer-val');
        const boxEl = document.getElementById('speech-timer-display');
        if (valEl) valEl.textContent = formatTimeMMSS(interviewState.timerSec);
        if (boxEl && interviewState.timerSec <= 20) boxEl.classList.add('warning');
        if (interviewState.timerSec <= 0) {
          cleanupInterviewView();
          const btn = document.getElementById('btn-speech-toggle');
          if (btn) btn.textContent = '2 Dk Başlat';
        }
      }, 1000);
    }
  });

  container.querySelector('#btn-speech-reset')?.addEventListener('click', () => {
    cleanupInterviewView();
    interviewState.timerSec = 120;
    renderInterviewView(container);
  });

  container.querySelectorAll('[data-rubric]').forEach((slider) => {
    slider.addEventListener('input', (e) => {
      const id = e.target.dataset.rubric;
      interviewState.rubricScores[id] = Number(e.target.value);
      const label = container.querySelector(`#val-${id}`);
      if (label) label.textContent = `${e.target.value}/20`;
      const sum = Object.values(interviewState.rubricScores).reduce((a, b) => a + b, 0);
      const badge = container.querySelector('#self-score-badge');
      if (badge) {
        badge.textContent = `${sum} / 100`;
        badge.className = `tag ${sum >= 70 ? 'tag-success' : sum >= 60 ? 'tag-warn' : 'tag-error'} mono`;
      }
      const verdict = container.querySelector('#self-score-verdict');
      if (verdict) verdict.innerHTML = getSelfVerdictHtml(sum);
    });
  });
}

function getSelfVerdictHtml(total) {
  if (total >= 70) {
    return '<span class="tag tag-success">Hem Sözlü (60) hem Temsil Yeteneği (70) barajının üzerinde</span>';
  }
  if (total >= 60) {
    return '<span class="tag tag-warn">Sözlü barajı (60) geçildi — Temsil Yeteneği (70) için geliştirme gerekir</span>';
  }
  return '<span class="tag tag-error">60 puan barajının altında — konuşma pratiğini artırın</span>';
}
