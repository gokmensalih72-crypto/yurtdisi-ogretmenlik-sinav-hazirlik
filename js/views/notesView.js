// Mevzuat & 2027 Hap Notlar Görünümü

import { EXAM_DOMAINS } from '../data/examMeta.js';
import { STUDY_NOTES } from '../data/studyNotes.js';
import { getDomainById, escapeHtml } from '../utils/scoring.js';

const notesState = {
  domain: 'all',
  query: '',
};

export function renderNotesView(container) {
  const qLower = notesState.query.trim().toLocaleLowerCase('tr-TR');

  const filtered = STUDY_NOTES.filter((note) => {
    if (notesState.domain !== 'all' && note.domain !== notesState.domain) return false;
    if (!qLower) return true;
    const hay = [
      note.title,
      note.summary,
      note.callout || '',
      ...(note.bullets || []),
      ...(note.table ? note.table.rows.flat() : []),
    ]
      .join(' ')
      .toLocaleLowerCase('tr-TR');
    return hay.includes(qLower);
  });

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">2027 Kılavuzu Özet Kaynağı</span>
          <h1>Mevzuat & Hap Notlar</h1>
          <p class="page-lead">
            2003/5753 sayılı Bakanlar Kurulu Kararı kritik sayıları, 657 DMK, 1 sayılı CBK,
            2027’de eklenen eğitim bilimleri başlıkları ve kültür-tarih özetleri.
          </p>
        </div>
      </div>

      <div class="row-between">
        <div class="filter-bar">
          <button type="button" class="pill-btn ${notesState.domain === 'all' ? 'active' : ''}" data-ndomain="all">Tümü</button>
          ${EXAM_DOMAINS.map(
            (d) => `
            <button type="button" class="pill-btn ${notesState.domain === d.id ? 'active' : ''}" data-ndomain="${d.id}">
              ${d.shortName}
            </button>
          `,
          ).join('')}
        </div>

        <div style="min-width:240px; flex:0 1 320px;">
          <input type="search" class="input" id="notes-search" placeholder="Örn: 3500, oybirliği, BEP, UNESCO..." value="${escapeHtml(notesState.query)}" aria-label="Notlarda ara">
        </div>
      </div>

      <div class="stack-lg">
        ${
          filtered.length === 0
            ? `<div class="surface muted">Aramanızla eşleşen not bulunamadı.</div>`
            : filtered
                .map((note) => {
                  const d = getDomainById(note.domain);
                  return `
                  <article class="surface stack-md notes-article" style="max-width:100%;">
                    <div>
                      <span class="tag ${d.tagClass}">${d.name}</span>
                      <h2 style="margin-top:0.5rem;">${escapeHtml(note.title)}</h2>
                      <p class="muted" style="margin:0;">${escapeHtml(note.summary)}</p>
                    </div>

                    ${
                      note.table
                        ? `<div style="overflow-x:auto;">
                            <table class="fact-table">
                              <thead>
                                <tr>${note.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
                              </thead>
                              <tbody>
                                ${note.table.rows
                                  .map(
                                    (row) => `
                                  <tr>
                                    <td style="font-weight:600; width:30%;">${escapeHtml(row[0])}</td>
                                    <td>${escapeHtml(row[1])}</td>
                                  </tr>
                                `,
                                  )
                                  .join('')}
                              </tbody>
                            </table>
                          </div>`
                        : ''
                    }

                    ${
                      note.bullets
                        ? `<ul style="margin:0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.65rem; max-width:74ch;">
                            ${note.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
                          </ul>`
                        : ''
                    }

                    ${note.callout ? `<div class="note-callout">${escapeHtml(note.callout)}</div>` : ''}
                  </article>
                `;
                })
                .join('')
        }
      </div>
    </div>
  `;

  container.querySelectorAll('[data-ndomain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      notesState.domain = btn.dataset.ndomain;
      renderNotesView(container);
    });
  });

  const searchInput = container.querySelector('#notes-search');
  searchInput?.addEventListener('input', (e) => {
    notesState.query = e.target.value;
    const pos = e.target.selectionStart;
    renderNotesView(container);
    const nextInput = container.querySelector('#notes-search');
    if (nextInput) {
      nextInput.focus();
      nextInput.setSelectionRange(pos, pos);
    }
  });
}
