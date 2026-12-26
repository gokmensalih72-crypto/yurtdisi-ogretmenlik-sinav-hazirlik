// 2027 MEB Yurt Dışı Öğretmenlik Sınavı — 18 Detaylı Konu Anlatımı Ünitesi (4 Alan)

import { NOTES_TURKCE } from './notesTurkce.js';
import { NOTES_TARIH_COG } from './notesTarihCog.js';
import { NOTES_EGITIM } from './notesEgitim.js';
import { NOTES_MEVZUAT } from './notesMevzuat.js';

export const STUDY_NOTES = [
  ...NOTES_TURKCE,
  ...NOTES_TARIH_COG,
  ...NOTES_EGITIM,
  ...NOTES_MEVZUAT,
];
