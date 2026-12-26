// 3D Bilgi Kartları (Flashcards) — Hızlı Tekrar ve Öğrenme Takibi

import { EXAM_DOMAINS } from '../data/examMeta.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { getDomainById, escapeHtml } from '../utils/scoring.js';
import { icon } from '../utils/icons.js';
import { store } from '../state/store.js';

const fcState = {
  domain: 'all',
  onlyUnmastered: false,
  index: 0,
  flipped: false,
};

let fcKeyHandler = null;

export function cleanupFlashcardsView() {
  if (fcKeyHandler) {
    window.removeEventListener('keydown', fcKeyHandler);
    fcKeyHandler = null;
  }
}

function getFilteredCards() {
  const mastered = new Set(store.state.masteredCards);
  return FLASHCARDS.filter((c) => {
    if (fcState.domain !== 'all' && c.domain !== fcState.domain) return false;
    if (fcState.onlyUnmastered && mastered.has(c.id)) return false;
    return true;
  });
}

export function renderFlashcardsView(container, { params, showToast }) {
  cleanupFlashcardsView();
  if (params?.domain) {
    fcState.domain = params.domain;
    fcState.index = 0;
    fcState.flipped = false;
  }
  render(container, { showToast });
}

function render(container, { showToast }) {
  cleanupFlashcardsView();
  const cards = getFilteredCards();
  if (fcState.index >= cards.length) fcState.index = 0;
  const card = cards[fcState.index];
  const masteredSet = new Set(store.state.masteredCards);
  const totalMastered = store.state.masteredCards.length;

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">Aktif Hatırlama</span>
          <h1>Bilgi Kartları (40 Yüksek Verimli Kart)</h1>
          <p class="page-lead">
            2003/5753 kritik sayıları, UNESCO mirasları, 2027 eğitim bilimleri kavramları ve tarih-coğrafya özetleri.
            Kartı çevirmek için tıklayın veya <span class="mono">Boşluk</span> tuşuna basın.
          </p>
        </div>
        <span class="tag tag-success mono">Öğrenilen: ${totalMastered}/${FLASHCARDS.length}</span>
      </div>

      <div class="row-between">
        <div class="filter-bar">
          <button type="button" class="pill-btn ${fcState.domain === 'all' ? 'active' : ''}" data-fcdomain="all">
            Tümü (${FLASHCARDS.length})
          </button>
          ${EXAM_DOMAINS.map(
            (d) => `
            <button type="button" class="pill-btn ${fcState.domain === d.id ? 'active' : ''}" data-fcdomain="${d.id}">
              ${d.shortName}
            </button>
          `,
          ).join('')}
        </div>

        <label class="row-wrap" style="font-size:0.86rem; cursor:pointer;">
          <input type="checkbox" id="fc-only-unmastered" ${fcState.onlyUnmastered ? 'checked' : ''} style="width:16px; height:16px; accent-color:var(--accent-primary);">
          <span>Sadece tekrar edilecekler</span>
        </label>
      </div>

      ${
        !card
          ? `<div class="surface stack-md" style="text-align:center; padding:3rem 1.5rem;">
              <h2>Bu destedeki tüm kartları öğrendiniz!</h2>
              <p class="muted" style="margin:0;">Filtreyi kaldırarak tüm kartları yeniden gözden geçirebilirsiniz.</p>
              <div>
                <button type="button" class="btn btn-primary" id="fc-show-all">Tüm Kartları Göster</button>
              </div>
            </div>`
          : renderCardStage(card, cards.length, masteredSet.has(card.id))
      }
    </div>
  `;

  container.querySelectorAll('[data-fcdomain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      fcState.domain = btn.dataset.fcdomain;
      fcState.index = 0;
      fcState.flipped = false;
      render(container, { showToast });
    });
  });

  container.querySelector('#fc-only-unmastered')?.addEventListener('change', (e) => {
    fcState.onlyUnmastered = e.target.checked;
    fcState.index = 0;
    fcState.flipped = false;
    render(container, { showToast });
  });

  container.querySelector('#fc-show-all')?.addEventListener('click', () => {
    fcState.onlyUnmastered = false;
    fcState.index = 0;
    fcState.flipped = false;
    render(container, { showToast });
  });

  if (!card) return;

  const flipCard = () => {
    fcState.flipped = !fcState.flipped;
    container.querySelector('#flashcard-el')?.classList.toggle('flipped', fcState.flipped);
  };

  container.querySelector('#flashcard-el')?.addEventListener('click', flipCard);

  container.querySelector('#fc-prev')?.addEventListener('click', () => {
    fcState.index = (fcState.index - 1 + cards.length) % cards.length;
    fcState.flipped = false;
    render(container, { showToast });
  });

  container.querySelector('#fc-next')?.addEventListener('click', () => {
    fcState.index = (fcState.index + 1) % cards.length;
    fcState.flipped = false;
    render(container, { showToast });
  });

  container.querySelector('#fc-mark-mastered')?.addEventListener('click', () => {
    store.setCardMastered(card.id, true);
    showToast('Kart "Öğrendim" olarak işaretlendi.');
    fcState.flipped = false;
    if (!fcState.onlyUnmastered) {
      fcState.index = (fcState.index + 1) % cards.length;
    }
    render(container, { showToast });
  });

  container.querySelector('#fc-mark-review')?.addEventListener('click', () => {
    store.setCardMastered(card.id, false);
    showToast('Kart tekrar listesinde tutuldu.');
    fcState.flipped = false;
    fcState.index = (fcState.index + 1) % cards.length;
    render(container, { showToast });
  });

  fcKeyHandler = (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.code === 'Space') {
      e.preventDefault();
      flipCard();
    } else if (e.key === 'ArrowRight') {
      fcState.index = (fcState.index + 1) % cards.length;
      fcState.flipped = false;
      render(container, { showToast });
    } else if (e.key === 'ArrowLeft') {
      fcState.index = (fcState.index - 1 + cards.length) % cards.length;
      fcState.flipped = false;
      render(container, { showToast });
    }
  };
  window.addEventListener('keydown', fcKeyHandler);
}

function renderCardStage(card, total, isMastered) {
  const domain = getDomainById(card.domain);
  return `
    <div class="stack-md">
      <div class="flashcard-stage">
        <div class="flashcard ${fcState.flipped ? 'flipped' : ''}" id="flashcard-el" role="button" tabindex="0" aria-label="Kartı çevir">
          <div class="flashcard-face flashcard-front">
            <div class="row-between">
              <span class="tag ${domain.tagClass}">${domain.shortName}</span>
              <span class="mono muted" style="font-size:0.82rem;">Kart ${fcState.index + 1} / ${total}</span>
            </div>
            <div class="flashcard-prompt">${escapeHtml(card.front)}</div>
            <div class="flashcard-hint">Cevabı görmek için karta tıklayın veya Boşluk tuşuna basın</div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div class="row-between">
              <span class="tag tag-success">Yanıt</span>
              ${isMastered ? '<span class="tag tag-success">Öğrenildi</span>' : '<span class="tag">Tekrar</span>'}
            </div>
            <div class="flashcard-answer">${escapeHtml(card.back)}</div>
            <div class="flashcard-hint">Ön yüze dönmek için tekrar tıklayın</div>
          </div>
        </div>
      </div>

      <div class="row-between" style="max-width:680px; margin:0 auto; width:100%;">
        <button type="button" class="btn btn-outline btn-sm" id="fc-prev">
          ${icon('arrowLeft')}
          <span>Önceki</span>
        </button>

        <div class="row-wrap">
          <button type="button" class="btn btn-outline btn-sm" id="fc-mark-review">Tekrar Et</button>
          <button type="button" class="btn btn-secondary btn-sm" id="fc-mark-mastered">
            ${icon('check')}
            <span>Öğrendim</span>
          </button>
        </div>

        <button type="button" class="btn btn-outline btn-sm" id="fc-next">
          <span>Sonraki</span>
          ${icon('arrowRight')}
        </button>
      </div>
    </div>
  `;
}
