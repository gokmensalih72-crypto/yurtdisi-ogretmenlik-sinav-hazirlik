// Konu Bazlı Test, Hızlı Karma Alıştırma, Yanlış Defteri ve Kaydedilenler

import { EXAM_DOMAINS } from '../data/examMeta.js';
import { ALL_QUESTIONS, QUESTIONS_BY_DOMAIN, shuffle, getDomainById, escapeHtml } from '../utils/scoring.js';
import { icon } from '../utils/icons.js';
import { store } from '../state/store.js';

const LETTERS = ['A', 'B', 'C', 'D'];

const viewState = {
  filterMode: 'all', // 'all' | 'turkce' | 'tarih' | 'egitim' | 'mevzuat' | 'mistakes' | 'bookmarks'
  queue: [],
  index: 0,
  answeredOption: null,
  sessionCorrect: 0,
  sessionTotal: 0,
};

function buildQueue(mode) {
  let pool = [];
  if (mode === 'mistakes') {
    const ids = new Set(store.state.mistakes);
    pool = ALL_QUESTIONS.filter((q) => ids.has(q.id));
  } else if (mode === 'bookmarks') {
    const ids = new Set(store.state.bookmarks);
    pool = ALL_QUESTIONS.filter((q) => ids.has(q.id));
  } else if (mode === 'all') {
    pool = ALL_QUESTIONS;
  } else {
    pool = QUESTIONS_BY_DOMAIN[mode] || ALL_QUESTIONS;
  }
  viewState.filterMode = mode;
  viewState.queue = shuffle(pool);
  viewState.index = 0;
  viewState.answeredOption = null;
  viewState.sessionCorrect = 0;
  viewState.sessionTotal = 0;
}

export function renderPracticeView(container, { params, showToast }) {
  if (params?.mode) {
    buildQueue(params.mode);
  } else if (params?.domain) {
    buildQueue(params.domain);
  } else if (viewState.queue.length === 0) {
    buildQueue('all');
  }

  render(container, { showToast });
}

function render(container, { showToast }) {
  const mistakesCount = store.state.mistakes.length;
  const bookmarksCount = store.state.bookmarks.length;
  const q = viewState.queue[viewState.index];

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">Anında Çözümlü Çalışma</span>
          <h1>Konu Testleri & Tekrar Havuzu</h1>
          <p class="page-lead">
            Her sorudan sonra ayrıntılı gerekçeli açıklamayı anında görün. Yanlış yaptığınız sorular
            otomatik olarak Yanlış Defteri’ne eklenir.
          </p>
        </div>
        <div class="row-wrap">
          <span class="tag tag-success mono">Bu oturum: ${viewState.sessionCorrect}/${viewState.sessionTotal} doğru</span>
          <button type="button" class="btn btn-outline btn-sm" id="btn-reshuffle">
            ${icon('shuffle')}
            <span>Karıştır</span>
          </button>
        </div>
      </div>

      <div class="filter-bar" role="tablist" aria-label="Konu filtresi">
        <button type="button" class="pill-btn ${viewState.filterMode === 'all' ? 'active' : ''}" data-mode="all">
          Karma Tümü (${ALL_QUESTIONS.length})
        </button>
        ${EXAM_DOMAINS.map(
          (d) => `
          <button type="button" class="pill-btn ${viewState.filterMode === d.id ? 'active' : ''}" data-mode="${d.id}">
            ${d.shortName} (${(QUESTIONS_BY_DOMAIN[d.id] || []).length})
          </button>
        `,
        ).join('')}
        <button type="button" class="pill-btn ${viewState.filterMode === 'mistakes' ? 'active' : ''}" data-mode="mistakes">
          Yanlış Defteri (${mistakesCount})
        </button>
        <button type="button" class="pill-btn ${viewState.filterMode === 'bookmarks' ? 'active' : ''}" data-mode="bookmarks">
          Kaydedilenler (${bookmarksCount})
        </button>
      </div>

      ${
        !q
          ? `<div class="surface stack-md" style="text-align:center; padding:3rem 1.5rem;">
              <h2>${viewState.filterMode === 'mistakes' ? 'Yanlış Defteriniz Tertemiz!' : 'Bu listede henüz soru yok'}</h2>
              <p class="muted" style="margin:0;">
                ${
                  viewState.filterMode === 'mistakes'
                    ? 'Hatalı yanıtladığınız sorular burada toplanır. Karma test çözerek yeni sorular keşfedebilirsiniz.'
                    : 'Soruların sağ üstündeki "Kaydet" düğmesiyle önemli soruları buraya ekleyebilirsiniz.'
                }
              </p>
              <div>
                <button type="button" class="btn btn-primary" id="btn-back-all">Karma Teste Geç</button>
              </div>
            </div>`
          : renderQuestionCard(q)
      }
    </div>
  `;

  container.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      buildQueue(btn.dataset.mode);
      render(container, { showToast });
    });
  });

  container.querySelector('#btn-reshuffle')?.addEventListener('click', () => {
    buildQueue(viewState.filterMode);
    showToast('Soru sırası karıştırıldı.');
    render(container, { showToast });
  });

  container.querySelector('#btn-back-all')?.addEventListener('click', () => {
    buildQueue('all');
    render(container, { showToast });
  });

  if (!q) return;

  container.querySelectorAll('.practice-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (viewState.answeredOption !== null) return;
      const chosen = Number(btn.dataset.opt);
      viewState.answeredOption = chosen;
      const isCorrect = chosen === q.answer;
      viewState.sessionTotal += 1;
      if (isCorrect) viewState.sessionCorrect += 1;
      store.recordAnswer(q.id, isCorrect);
      render(container, { showToast });
    });
  });

  container.querySelector('#btn-practice-bookmark')?.addEventListener('click', () => {
    const added = store.toggleBookmark(q.id);
    showToast(added ? 'Soru kaydedildi.' : 'Soru kayıtlardan çıkarıldı.');
    render(container, { showToast });
  });

  container.querySelector('#btn-practice-prev')?.addEventListener('click', () => {
    if (viewState.index > 0) {
      viewState.index -= 1;
      viewState.answeredOption = null;
      render(container, { showToast });
    }
  });

  container.querySelector('#btn-practice-next')?.addEventListener('click', () => {
    if (viewState.index < viewState.queue.length - 1) {
      viewState.index += 1;
      viewState.answeredOption = null;
    } else {
      showToast('Bu turdaki tüm soruları tamamladınız! Havuz yeniden karıştırıldı.');
      buildQueue(viewState.filterMode);
    }
    render(container, { showToast });
  });
}

function renderQuestionCard(q) {
  const domain = getDomainById(q.domain);
  const isAnswered = viewState.answeredOption !== null;
  const isCorrect = viewState.answeredOption === q.answer;
  const isBookmarked = store.isBookmarked(q.id);

  return `
    <article class="question-card">
      <div class="question-meta">
        <div class="row-wrap">
          <span class="question-number">SORU ${viewState.index + 1} / ${viewState.queue.length}</span>
          <span class="tag ${domain.tagClass}">${domain.shortName}</span>
          <span class="muted" style="font-size:0.82rem;">${escapeHtml(q.subtopic)}</span>
        </div>
        <button type="button" class="btn-ghost btn-sm" id="btn-practice-bookmark">
          ${icon('bookmark')}
          <span>${isBookmarked ? 'Kaydedildi' : 'Kaydet'}</span>
        </button>
      </div>

      <p class="question-stem">${escapeHtml(q.stem)}</p>

      <div class="options-list">
        ${q.options
          .map((opt, idx) => {
            let cls = 'option-btn practice-opt';
            if (isAnswered) {
              if (idx === q.answer) cls += ' correct';
              else if (idx === viewState.answeredOption) cls += ' incorrect';
            }
            return `
              <button type="button" class="${cls}" data-opt="${idx}" ${isAnswered ? 'disabled' : ''}>
                <span class="option-letter">${LETTERS[idx]}</span>
                <span>${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        isAnswered
          ? `<div class="explanation-box ${isCorrect ? 'is-correct' : 'is-wrong'}">
              <strong>${isCorrect ? 'Doğru Yanıt!' : `Yanlış — Doğru Seçenek: ${LETTERS[q.answer]}`}</strong>
              <p style="margin:0.4rem 0 0;">${escapeHtml(q.explanation)}</p>
            </div>`
          : ''
      }

      <div class="question-footer">
        <button type="button" class="btn btn-outline btn-sm" id="btn-practice-prev" ${viewState.index === 0 ? 'disabled' : ''}>
          ${icon('arrowLeft')}
          <span>Önceki</span>
        </button>
        <button type="button" class="btn ${isAnswered ? 'btn-primary' : 'btn-outline'} btn-sm" id="btn-practice-next">
          <span>${viewState.index === viewState.queue.length - 1 ? 'Turu Tamamla & Yenile' : 'Sonraki Soru'}</span>
          ${icon('arrowRight')}
        </button>
      </div>
    </article>
  `;
}
