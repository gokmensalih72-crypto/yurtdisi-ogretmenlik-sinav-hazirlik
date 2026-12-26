// Detaylı Konu Anlatımı & Mevzuat Rehberi Görünümü (18 Ünite, 4 Alan)

import { EXAM_DOMAINS } from '../data/examMeta.js';
import { STUDY_NOTES } from '../data/studyNotes.js';
import { getDomainById, escapeHtml } from '../utils/scoring.js';
import { icon } from '../utils/icons.js';
import { store } from '../state/store.js';

const notesState = {
  domain: 'all',
  query: '',
  selectedId: null,
};

export function renderNotesView(container, ctx = {}) {
  const { navigate, showToast, params } = ctx;
  if (params?.domain) {
    notesState.domain = params.domain;
    notesState.selectedId = null;
  }

  const qLower = notesState.query.trim().toLocaleLowerCase('tr-TR');

  const filtered = STUDY_NOTES.filter((note) => {
    if (notesState.domain !== 'all' && note.domain !== notesState.domain) return false;
    if (!qLower) return true;
    const hay = [
      note.title,
      note.summary,
      note.mnemonic || '',
      note.examTip || '',
      note.callout || '',
      ...(note.objectives || []),
      ...(note.sections || []).flatMap((s) => [s.heading, s.body, ...(s.points || [])]),
      ...(note.bullets || []),
      ...(note.table ? [note.table.title || '', ...note.table.headers, ...note.table.rows.flat()] : []),
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');
    return hay.includes(qLower);
  });

  if (filtered.length > 0 && !filtered.some((n) => n.id === notesState.selectedId)) {
    notesState.selectedId = filtered[0].id;
  }

  const activeIndex = filtered.findIndex((n) => n.id === notesState.selectedId);
  const activeLesson = activeIndex >= 0 ? filtered[activeIndex] : null;
  const readCount = (store.state.readLessons || []).length;

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">2027 Kılavuzu Detaylı Ders Kitabı</span>
          <h1>Konu Anlatımı & Mevzuat Rehberi</h1>
          <p class="page-lead">
            Her sınav alanında öğrenmeyi kolaylaştıran yapılandırılmış konu anlatımları, karşılaştırma tabloları,
            hafıza kodlamaları ve MEB sınav ipuçları.
          </p>
        </div>
        <span class="tag tag-success mono">Okunan: ${readCount}/${STUDY_NOTES.length} Konu</span>
      </div>

      <div class="row-between">
        <div class="filter-bar">
          <button type="button" class="pill-btn ${notesState.domain === 'all' ? 'active' : ''}" data-ndomain="all">
            Tümü (${STUDY_NOTES.length})
          </button>
          ${EXAM_DOMAINS.map((d) => {
            const count = STUDY_NOTES.filter((n) => n.domain === d.id).length;
            return `
              <button type="button" class="pill-btn ${notesState.domain === d.id ? 'active' : ''}" data-ndomain="${d.id}">
                ${d.shortName} (${count})
              </button>
            `;
          }).join('')}
        </div>

        <div style="min-width:240px; flex:0 1 320px;">
          <input type="search" class="input" id="notes-search" placeholder="Konu, kanun maddesi, kavram ara..." value="${escapeHtml(notesState.query)}" aria-label="Konu anlatımlarında ara">
        </div>
      </div>

      ${
        !activeLesson
          ? `<div class="surface muted">Aramanızla eşleşen konu anlatımı bulunamadı.</div>`
          : `<div class="lesson-layout">
              <aside class="lesson-toc" aria-label="Ünite listesi">
                <div class="nav-group-label" style="padding:0.2rem 0.5rem 0.4rem;">Üniteler (${filtered.length})</div>
                ${filtered
                  .map((lesson, idx) => {
                    const d = getDomainById(lesson.domain);
                    const isRead = store.isLessonRead(lesson.id);
                    const isActive = lesson.id === activeLesson.id;
                    return `
                    <button type="button" class="lesson-toc-item ${isActive ? 'active' : ''}" data-lesson-id="${lesson.id}">
                      <span class="lesson-toc-meta">
                        <span style="color:${d.colorVar}; font-weight:600;">${d.shortName}</span>
                        <span>${isRead ? '✓ Okundu' : `${lesson.readMinutes || 6} dk`}</span>
                      </span>
                      <span class="lesson-toc-title">${idx + 1}. ${escapeHtml(lesson.title)}</span>
                    </button>
                  `;
                  })
                  .join('')}
              </aside>

              ${renderLessonReader(activeLesson, activeIndex, filtered.length)}
            </div>`
      }
    </div>
  `;

  container.querySelectorAll('[data-ndomain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      notesState.domain = btn.dataset.ndomain;
      notesState.selectedId = null;
      renderNotesView(container, ctx);
    });
  });

  container.querySelectorAll('[data-lesson-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      notesState.selectedId = btn.dataset.lessonId;
      renderNotesView(container, ctx);
      container.querySelector('.lesson-reader')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const searchInput = container.querySelector('#notes-search');
  searchInput?.addEventListener('input', (e) => {
    notesState.query = e.target.value;
    const pos = e.target.selectionStart;
    renderNotesView(container, ctx);
    const nextInput = container.querySelector('#notes-search');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(pos, pos);
    }
  });

  if (!activeLesson) return;

  container.querySelector('#btn-toggle-lesson-read')?.addEventListener('click', () => {
    const nowRead = store.toggleLessonRead(activeLesson.id);
    showToast?.(nowRead ? 'Konu "Okundu" olarak işaretlendi.' : 'Konu okundu işareti kaldırıldı.');
    renderNotesView(container, ctx);
  });

  container.querySelector('#btn-lesson-practice')?.addEventListener('click', () => {
    navigate?.('practice', { domain: activeLesson.domain });
  });

  container.querySelector('#btn-lesson-prev')?.addEventListener('click', () => {
    if (activeIndex > 0) {
      notesState.selectedId = filtered[activeIndex - 1].id;
      renderNotesView(container, ctx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  container.querySelector('#btn-lesson-next')?.addEventListener('click', () => {
    if (activeIndex < filtered.length - 1) {
      notesState.selectedId = filtered[activeIndex + 1].id;
      renderNotesView(container, ctx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

function renderLessonReader(lesson, index, total) {
  const d = getDomainById(lesson.domain);
  const isRead = store.isLessonRead(lesson.id);

  return `
    <article class="lesson-reader">
      <header class="stack-sm">
        <div class="row-between">
          <div class="row-wrap">
            <span class="tag ${d.tagClass}">${d.name}</span>
            <span class="tag mono">~${lesson.readMinutes || 6} dk okuma</span>
          </div>
          ${isRead ? '<span class="tag tag-success">✓ Okundu</span>' : '<span class="tag">Okunmadı</span>'}
        </div>
        <h2 style="font-size:1.55rem; margin:0.25rem 0 0;">${escapeHtml(lesson.title)}</h2>
        <p class="page-lead" style="margin:0;">${escapeHtml(lesson.summary)}</p>
      </header>

      ${
        lesson.objectives?.length
          ? `<div class="objectives-box stack-sm">
              <strong style="font-size:0.86rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--accent-secondary);">Bu Konuda Öğrenecekleriniz</strong>
              <ul class="lesson-points" style="font-size:0.9rem;">
                ${lesson.objectives.map((obj) => `<li>${escapeHtml(obj)}</li>`).join('')}
              </ul>
            </div>`
          : ''
      }

      ${
        lesson.sections?.length
          ? `<div class="stack-md">
              ${lesson.sections
                .map(
                  (sec) => `
                <section class="lesson-section">
                  <h3>${escapeHtml(sec.heading)}</h3>
                  ${sec.body ? `<p>${escapeHtml(sec.body)}</p>` : ''}
                  ${
                    sec.points?.length
                      ? `<ul class="lesson-points">
                          ${sec.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                        </ul>`
                      : ''
                  }
                </section>
              `,
                )
                .join('')}
            </div>`
          : ''
      }

      ${
        lesson.table
          ? `<section class="lesson-section">
              ${lesson.table.title ? `<h3>${escapeHtml(lesson.table.title)}</h3>` : ''}
              <div style="overflow-x:auto;">
                <table class="fact-table">
                  <thead>
                    <tr>${lesson.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${lesson.table.rows
                      .map(
                        (row) => `
                      <tr>
                        ${row
                          .map((cell, ci) => `<td ${ci === 0 ? 'style="font-weight:600;"' : ''}>${escapeHtml(cell)}</td>`)
                          .join('')}
                      </tr>
                    `,
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </section>`
          : ''
      }

      ${
        lesson.mnemonic
          ? `<div class="mnemonic-box">
              <strong>Hafıza Kodlaması & Kolay Öğrenme İpucu:</strong>
              <div style="margin-top:0.3rem;">${escapeHtml(lesson.mnemonic)}</div>
            </div>`
          : ''
      }

      ${
        lesson.examTip || lesson.callout
          ? `<div class="exam-tip-box">
              <strong>MEB Sınav Tuzağı & Kritik Not:</strong>
              <div style="margin-top:0.3rem;">${escapeHtml(lesson.examTip || lesson.callout)}</div>
            </div>`
          : ''
      }

      <footer class="lesson-footer-bar">
        <div class="row-wrap">
          <button type="button" class="btn btn-outline btn-sm" id="btn-lesson-prev" ${index === 0 ? 'disabled' : ''}>
            ${icon('arrowLeft')}
            <span>Önceki Konu</span>
          </button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-lesson-next" ${index >= total - 1 ? 'disabled' : ''}>
            <span>Sonraki Konu</span>
            ${icon('arrowRight')}
          </button>
        </div>

        <div class="row-wrap">
          <button type="button" class="btn ${isRead ? 'btn-outline' : 'btn-secondary'} btn-sm" id="btn-toggle-lesson-read">
            ${icon('check')}
            <span>${isRead ? 'Okundu (Geri Al)' : 'Bu Konuyu Okudum'}</span>
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-lesson-practice">
            <span>Bu Alandan Soru Çöz</span>
            ${icon('arrowRight')}
          </button>
        </div>
      </footer>
    </article>
  `;
}
