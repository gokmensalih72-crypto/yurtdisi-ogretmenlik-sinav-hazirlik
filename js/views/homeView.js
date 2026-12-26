// Çalışma Merkezi (Ana Sayfa) Görünümü

import { EXAM_DOMAINS, EXAM_META, EXAM_TIMELINE } from '../data/examMeta.js';
import { FLASHCARDS } from '../data/flashcards.js';
import { ALL_QUESTIONS, QUESTIONS_BY_DOMAIN, getCountdownToWrittenExam, formatTimeMMSS } from '../utils/scoring.js';
import { icon } from '../utils/icons.js';
import { store } from '../state/store.js';

export function renderHomeView(container, { navigate, showToast }) {
  const { solved, mistakes, bookmarks, masteredCards, examHistory, streakDays } = store.state;
  const totalPool = ALL_QUESTIONS.length;
  const solvedIds = Object.keys(solved);
  const correctSolvedCount = solvedIds.filter((id) => solved[id]?.isCorrect).length;
  const accuracyPct = solvedIds.length > 0 ? Math.round((correctSolvedCount / solvedIds.length) * 100) : 0;
  const countdown = getCountdownToWrittenExam();
  const latestExam = examHistory[0];

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <section class="hero-panel" aria-label="Genel bakış">
        <div class="stack-md">
          <div>
            <span class="eyebrow">2027 MEB Kılavuzuna Tam Uyumlu</span>
            <h1>Yurt Dışı Öğretmenlik Sınavı Hazırlık Merkezi</h1>
            <p class="page-lead">
              7 Şubat 2027 Mesleki Yeterlilik Yazılı Sınavı (60 soru · 75 dk), sözlü değerlendirme ve
              Temsil Yeteneği mülakatı için tek yerde yapılandırılmış çalışma ortamı.
            </p>
          </div>
          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="home-start-exam">
              ${icon('clock')}
              <span>60 Soruluk e-Sınav Başlat</span>
            </button>
            <button type="button" class="btn btn-outline" id="home-quick-practice">
              ${icon('layers')}
              <span>Konu Testi Çöz</span>
            </button>
            ${
              mistakes.length > 0
                ? `<button type="button" class="btn btn-outline" id="home-review-mistakes">
                    <span>Yanlışlarımı Tekrarla (${mistakes.length})</span>
                  </button>`
                : ''
            }
          </div>
        </div>

        <div class="hero-metrics">
          <div class="metric-box">
            <div class="metric-value">${countdown.isPast ? 'Tamamlandı' : `${countdown.days} Gün`}</div>
            <div class="metric-label">Yazılı sınava kalan (${EXAM_META.writtenDateLabel})</div>
          </div>
          <div class="metric-box">
            <div class="metric-value">${solvedIds.length}<span class="muted" style="font-size:0.95rem">/${totalPool}</span></div>
            <div class="metric-label">Çözülen soru · Başarı %${accuracyPct}</div>
          </div>
          <div class="metric-box">
            <div class="metric-value">${masteredCards.length}<span class="muted" style="font-size:0.95rem">/${FLASHCARDS.length}</span></div>
            <div class="metric-label">Öğrenilen bilgi kartı</div>
          </div>
          <div class="metric-box">
            <div class="metric-value">${latestExam ? `${latestExam.score.toFixed(1)}` : `${streakDays || 0} Gün`}</div>
            <div class="metric-label">${latestExam ? 'Son deneme puanı (Baraj 60)' : 'Aktif çalışma serisi'}</div>
          </div>
        </div>
      </section>

      <section aria-labelledby="domains-heading">
        <div class="row-between" style="margin-bottom: 1rem;">
          <div>
            <span class="eyebrow">Resmî Soru Dağılımı</span>
            <h2 id="domains-heading" style="margin:0;">2027 Yazılı Sınav Alanları (60 Soru)</h2>
          </div>
          <span class="tag">Yanlış doğruyu götürmez · Baraj: 60 puan (36 doğru)</span>
        </div>

        <div class="grid-2">
          ${EXAM_DOMAINS.map((d) => {
            const pool = QUESTIONS_BY_DOMAIN[d.id] || [];
            const domainSolved = pool.filter((q) => solved[q.id]);
            const domainCorrect = pool.filter((q) => solved[q.id]?.isCorrect);
            const pct = pool.length > 0 ? Math.round((domainCorrect.length / pool.length) * 100) : 0;
            return `
              <article class="domain-card">
                <div class="domain-head">
                  <div>
                    <span class="tag ${d.tagClass}">Bölüm ${d.code}</span>
                    <h3 style="margin-top:0.45rem;">${d.name}</h3>
                  </div>
                  <span class="domain-weight">${d.questionCount} Soru · %${d.weightPct.toFixed(1)}</span>
                </div>
                <p class="domain-subtopics">${d.description}</p>
                <div class="stack-sm">
                  <div class="row-between" style="font-size:0.8rem;">
                    <span class="muted">Havuz ilerlemesi: ${domainCorrect.length}/${pool.length} doğru (${domainSolved.length} çözüldü)</span>
                    <span class="mono" style="font-weight:600;">%${pct}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill" style="width:${pct}%; background:${d.colorVar};"></div>
                  </div>
                </div>
                <div class="row-wrap" style="margin-top:0.25rem;">
                  <button type="button" class="btn btn-outline btn-sm domain-practice-btn" data-domain="${d.id}">
                    Konu Testi Çöz
                  </button>
                  <button type="button" class="btn-ghost btn-sm domain-cards-btn" data-domain="${d.id}">
                    Bilgi Kartları
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </section>

      <section class="surface" aria-labelledby="timeline-heading">
        <div class="row-between" style="margin-bottom: 1rem;">
          <div>
            <span class="eyebrow">Üç Aşamalı Seçim Süreci</span>
            <h2 id="timeline-heading" style="margin:0;">2027 MEB Sınav Takvimi</h2>
          </div>
          <span class="muted" style="font-size:0.84rem;">Toplam Kontenjan: ${EXAM_META.totalTeacherQuota} öğretmen · ${EXAM_META.countryGroupCount} ülke grubu</span>
        </div>
        <div class="timeline-list">
          ${EXAM_TIMELINE.map(
            (item) => `
            <div class="timeline-step ${item.primary ? 'primary-stage' : ''}">
              <div class="timeline-date">${item.stage} · ${item.date}</div>
              <div class="timeline-title">${item.title}</div>
              <p class="timeline-desc">${item.detail}</p>
            </div>
          `,
          ).join('')}
        </div>
      </section>

      <section class="grid-2" aria-label="Son denemeler ve hızlı araçlar">
        <div class="surface stack-md">
          <div class="row-between">
            <h2 style="margin:0;">Son Deneme Sınavları</h2>
            ${
              examHistory.length > 0
                ? `<button type="button" class="btn-ghost btn-sm" id="reset-progress-btn">Verileri Sıfırla</button>`
                : ''
            }
          </div>
          ${
            examHistory.length === 0
              ? `<p class="muted" style="margin:0;">Henüz tamamlanmış bir 60 soruluk deneme sınavınız yok. İlk denemenizi başlatarak 4 alandaki güçlü ve zayıf yönlerinizi görün.</p>`
              : `<div class="stack-sm">
                  ${examHistory
                    .slice(0, 5)
                    .map((ex) => {
                      const passed = ex.score >= EXAM_META.writtenPassScore;
                      const dateStr = new Date(ex.dateISO).toLocaleDateString('tr-TR', {
                        day: '2-digit',
                        month: 'short',
                        hour: '2-digit',
                        minute: '2-digit',
                      });
                      return `
                        <div class="history-row">
                          <div>
                            <div style="font-weight:600; font-size:0.9rem;">${dateStr}</div>
                            <div class="muted" style="font-size:0.78rem;">${ex.correct} doğru · ${ex.wrong} yanlış · ${ex.blank} boş · Süre ${formatTimeMMSS(ex.elapsedSec)}</div>
                          </div>
                          <span class="tag ${passed ? 'tag-success' : 'tag-error'} mono">${ex.score.toFixed(2)} Puan</span>
                        </div>
                      `;
                    })
                    .join('')}
                </div>`
          }
        </div>

        <div class="surface stack-md">
          <h2 style="margin:0;">Kişisel Tekrar & Mülakat Araçları</h2>
          <div class="stack-sm">
            <button type="button" class="history-row" style="border:none; width:100%; text-align:left;" id="go-mistakes">
              <div>
                <div style="font-weight:600;">Yanlış Defteri</div>
                <div class="muted" style="font-size:0.8rem;">Hatalı çözdüğünüz sorular otomatik toplanır, doğru yapınca listeden çıkar.</div>
              </div>
              <span class="tag ${mistakes.length > 0 ? 'tag-error' : 'tag-success'} mono">${mistakes.length} Soru</span>
            </button>
            <button type="button" class="history-row" style="border:none; width:100%; text-align:left;" id="go-bookmarks">
              <div>
                <div style="font-weight:600;">Kaydedilen Sorular</div>
                <div class="muted" style="font-size:0.8rem;">Tekrar bakmak için işaretlediğiniz önemli sorular.</div>
              </div>
              <span class="tag mono">${bookmarks.length} Soru</span>
            </button>
            <button type="button" class="history-row" style="border:none; width:100%; text-align:left;" id="go-interview">
              <div>
                <div style="font-weight:600;">Sözlü & Temsil Stüdyosu</div>
                <div class="muted" style="font-size:0.8rem;">5 resmî ölçüt, 2 dakikalık konuşma sayacı ve komisyon soruları.</div>
              </div>
              <span class="tag tag-egitim">Hazırlan</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  `;

  container.querySelector('#home-start-exam')?.addEventListener('click', () => navigate('exam'));
  container.querySelector('#home-quick-practice')?.addEventListener('click', () => navigate('practice'));
  container.querySelector('#home-review-mistakes')?.addEventListener('click', () => navigate('practice', { mode: 'mistakes' }));
  container.querySelector('#go-mistakes')?.addEventListener('click', () => navigate('practice', { mode: 'mistakes' }));
  container.querySelector('#go-bookmarks')?.addEventListener('click', () => navigate('practice', { mode: 'bookmarks' }));
  container.querySelector('#go-interview')?.addEventListener('click', () => navigate('interview'));

  container.querySelectorAll('.domain-practice-btn').forEach((btn) => {
    btn.addEventListener('click', () => navigate('practice', { domain: btn.dataset.domain }));
  });

  container.querySelectorAll('.domain-cards-btn').forEach((btn) => {
    btn.addEventListener('click', () => navigate('flashcards', { domain: btn.dataset.domain }));
  });

  container.querySelector('#reset-progress-btn')?.addEventListener('click', () => {
    if (window.confirm('Tüm çözülen soru istatistikleri, yanlış defteri ve deneme geçmişi sıfırlansın mı?')) {
      store.resetProgress();
      showToast('Çalışma verileri sıfırlandı.');
      renderHomeView(container, { navigate, showToast });
    }
  });
}
