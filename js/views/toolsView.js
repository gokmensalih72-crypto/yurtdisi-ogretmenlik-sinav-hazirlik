// 2027 Puan Hesaplayıcı (Yazılı + Sözlü + Temsil) & 6 Soruda Başvuru Şartı Kontrolü

import { ELIGIBILITY_CHECKS, TIE_BREAKER_RULES } from '../data/examMeta.js';
import { calculateThreeStageResult, escapeHtml } from '../utils/scoring.js';
import { store } from '../state/store.js';

const calcState = {
  writtenCorrect: 48,
  oralScore: 80,
  representationScore: 84,
};

export function renderToolsView(container) {
  const res = calculateThreeStageResult(calcState);
  const checkedCount = ELIGIBILITY_CHECKS.filter((c) => store.state.eligibility[c.id]).length;
  const allEligible = checkedCount === ELIGIBILITY_CHECKS.length;

  container.innerHTML = `
    <div class="stack-lg view-enter">
      <div class="page-header">
        <div>
          <span class="eyebrow">2027 Kılavuzu Araçları</span>
          <h1>Puan & Başvuru Şartı Hesaplayıcısı</h1>
          <p class="page-lead">
            Yazılı sınav doğru sayınız, sözlü puanınız ve Temsil Yeteneği puanınızla görevlendirmeye esas
            nihai başarı puanınızı 2027 MEB formülüne göre anında hesaplayın.
          </p>
        </div>
      </div>

      <section class="grid-2">
        <div class="surface stack-md">
          <h2>3 Aşamalı Başarı Puanı Hesaplayıcı</h2>

          <div class="stack-sm">
            <div class="row-between">
              <label for="inp-written" style="font-weight:600;">1. Yazılı Sınav Doğru Sayısı (0–60)</label>
              <span class="mono" style="font-weight:600;" id="lbl-written">${calcState.writtenCorrect} doğru → ${res.writtenScore.toFixed(2)} puan</span>
            </div>
            <input type="range" id="inp-written" min="0" max="60" value="${calcState.writtenCorrect}">
            <div class="muted" style="font-size:0.78rem;">Formül: (Doğru / 60) × 100 · Baraj: 60 puan (36 doğru)</div>
          </div>

          <div class="stack-sm">
            <div class="row-between">
              <label for="inp-oral" style="font-weight:600;">2. Mesleki Yeterlilik Sözlü Puanı (0–100)</label>
              <span class="mono" style="font-weight:600;" id="lbl-oral">${calcState.oralScore} puan</span>
            </div>
            <input type="range" id="inp-oral" min="0" max="100" value="${calcState.oralScore}">
            <div class="muted" style="font-size:0.78rem;">MEB Komisyonu (Ankara) · Baraj: 60 puan</div>
          </div>

          <div class="stack-sm">
            <div class="row-between">
              <label for="inp-rep" style="font-weight:600;">3. Temsil Yeteneği Sınav Puanı (0–100)</label>
              <span class="mono" style="font-weight:600;" id="lbl-rep">${calcState.representationScore} puan</span>
            </div>
            <input type="range" id="inp-rep" min="0" max="100" value="${calcState.representationScore}">
            <div class="muted" style="font-size:0.78rem;">Bakanlıklararası Ortak Kültür Komisyonu · Baraj: 70 puan</div>
          </div>

          <div class="surface-subtle stack-sm" id="calc-result-box">
            ${renderCalcResultHtml(res)}
          </div>
        </div>

        <div class="surface stack-md">
          <h2>Puan Eşitliğinde 4 Basamaklı Öncelik Sırası</h2>
          <p class="muted" style="margin:0; font-size:0.88rem;">
            2027 kılavuzuna göre görevlendirmeye esas nihai başarı puanları eşit çıkarsa sıralama sırasıyla şu kriterlere göre yapılır:
          </p>
          <ol style="margin:0; padding-left:1.3rem; display:flex; flex-direction:column; gap:0.55rem;">
            ${TIE_BREAKER_RULES.map((rule) => `<li><strong>${escapeHtml(rule)}</strong></li>`).join('')}
          </ol>

          <div class="note-callout">
            <strong>Geçerlilik & Feragat Kuralı:</strong> 2027 sınav sonuçları 2030 yılının sonuna kadar geçerlidir.
            Görevlendirmeye hak kazandıktan sonra vazgeçenlerin başvuruları 3 yıl süreyle kabul edilmez.
          </div>
        </div>
      </section>

      <section class="surface stack-md">
        <div class="row-between">
          <div>
            <span class="eyebrow">Hızlı Kontrol Listesi</span>
            <h2 style="margin:0;">6 Soruda Başvuru Şartı Kontrolü</h2>
          </div>
          <span class="tag ${allEligible ? 'tag-success' : 'tag-warn'} mono" id="elig-status">
            ${checkedCount} / ${ELIGIBILITY_CHECKS.length} Şart Sağlandı
          </span>
        </div>

        <div class="stack-sm">
          ${ELIGIBILITY_CHECKS.map((item) => {
            const checked = Boolean(store.state.eligibility[item.id]);
            return `
              <label class="check-item">
                <input type="checkbox" data-elig="${item.id}" ${checked ? 'checked' : ''}>
                <div>
                  <div style="font-weight:600; font-size:0.92rem;">${escapeHtml(item.label)}</div>
                  <div class="muted" style="font-size:0.8rem; margin-top:0.15rem;">${escapeHtml(item.detail)}</div>
                </div>
              </label>
            `;
          }).join('')}
        </div>

        <div id="elig-summary" class="note-callout" style="${allEligible ? 'background:var(--status-success-soft); border-left-color:var(--status-success);' : ''}">
          ${
            allEligible
              ? '<strong>Tüm temel başvuru şartlarını işaretlediniz!</strong> Branş ve dil belgesi detayları için MEB’in resmî 2027 ülke grubu kontenjan tablosunu da doğrulamayı unutmayın.'
              : 'Eksik kalan maddeler başvuruya engel oluşturabilir. Tüm maddeleri kendi MEBBİS hizmet cetvelinize göre kontrol ediniz.'
          }
        </div>
      </section>
    </div>
  `;

  const updateCalc = () => {
    const updated = calculateThreeStageResult(calcState);
    const lw = container.querySelector('#lbl-written');
    const lo = container.querySelector('#lbl-oral');
    const lr = container.querySelector('#lbl-rep');
    const box = container.querySelector('#calc-result-box');
    if (lw) lw.textContent = `${calcState.writtenCorrect} doğru → ${updated.writtenScore.toFixed(2)} puan`;
    if (lo) lo.textContent = `${calcState.oralScore} puan`;
    if (lr) lr.textContent = `${calcState.representationScore} puan`;
    if (box) box.innerHTML = renderCalcResultHtml(updated);
  };

  container.querySelector('#inp-written')?.addEventListener('input', (e) => {
    calcState.writtenCorrect = Number(e.target.value);
    updateCalc();
  });
  container.querySelector('#inp-oral')?.addEventListener('input', (e) => {
    calcState.oralScore = Number(e.target.value);
    updateCalc();
  });
  container.querySelector('#inp-rep')?.addEventListener('input', (e) => {
    calcState.representationScore = Number(e.target.value);
    updateCalc();
  });

  container.querySelectorAll('[data-elig]').forEach((cb) => {
    cb.addEventListener('change', (e) => {
      store.setEligibility(e.target.dataset.elig, e.target.checked);
      renderToolsView(container);
    });
  });
}

function renderCalcResultHtml(res) {
  return `
    <div class="row-between">
      <span>Yazılı Sınav Puanı</span>
      <span class="tag ${res.writtenPassed ? 'tag-success' : 'tag-error'} mono">${res.writtenScore.toFixed(2)} ${res.writtenPassed ? '(Geçti)' : '(Baraj Altı)'}</span>
    </div>
    <div class="row-between">
      <span>Mesleki Yeterlilik Puanı (Yazılı + Sözlü) / 2</span>
      <span class="tag ${res.mypPassed ? 'tag-success' : 'tag-error'} mono">${res.myp.toFixed(2)} ${res.mypPassed ? '(Geçti)' : '(Baraj Altı)'}</span>
    </div>
    <div class="row-between" style="padding-top:0.5rem; border-top:1px solid var(--border-subtle);">
      <strong>Görevlendirmeye Esas Nihai Puan</strong>
      <strong class="mono" style="font-size:1.3rem; color:${res.allPassed ? 'var(--status-success)' : 'var(--status-error)'};">
        ${res.finalScore.toFixed(2)}
      </strong>
    </div>
    <div class="muted" style="font-size:0.8rem;">
      ${
        res.allPassed
          ? 'Tüm aşama barajları (60 / 60 / 70) geçildi. Ülke grubu ve alan bazlı sıralamaya girersiniz.'
          : 'En az bir aşamada baraj puanının altında kalındı (Yazılı ≥ 60, Sözlü ≥ 60, Temsil ≥ 70 olmalıdır).'
      }
    </div>
  `;
}
