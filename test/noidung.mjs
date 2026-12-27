// Kiểm nội dung các giai đoạn, không cần trình duyệt: đủ số lượng, đủ chủ đề, câu không quá dài.
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const CU = 137; // số mục có sẵn trước khi chia giai đoạn
const CHI_TIEU = { 1: 250, 2: 500, 3: 800, 4: 1150, 5: 1500 }; // tổng cộng dồn tới từng giai đoạn
const DAI = [0, 10, 14, 18, 24, 30]; // số chữ tối đa của câu ví dụ
const dir = new URL('../src/js/', import.meta.url), doc = f => readFileSync(new URL(f, dir), 'utf8').replace("'use strict';", '');
const files = ['giaidoan.js', ...readdirSync(dir).filter(f => /^nd\d\.js$/.test(f)).sort()];
const T = vm.runInNewContext(`const ITEMS = {}, item = (g, id, en, vi, ex, exv, ipa) => { if (ITEMS[id]) throw new Error('trùng mã ' + id); ITEMS[id] = { id, g, en, vi, ex, exv, ipa }; }, Save = { d: { bang: 0, it: {} } };
${files.map(doc).join('\n')}
({ tu: Object.values(ITEMS), CD, GD, KICH })`);
const soChu = s => s.trim().split(/\s+/).length;

let tong = CU;
for (let g = 1; g <= 5; g++) {
  const L = T.tu.filter(t => t.gd === g); tong += L.length; if (!CHI_TIEU[g]) continue;
  const cd = {}; for (const t of L) cd[t.cd] = (cd[t.cd] || 0) + 1; console.log(`GĐ ${g}: ${L.length} mục mới, cộng dồn ${tong}/${CHI_TIEU[g]}`, cd);
  assert.ok(tong >= CHI_TIEU[g], `GĐ ${g} thiếu ${CHI_TIEU[g] - tong} mục`); assert.ok(Object.keys(cd).length >= 6, `GĐ ${g} thiếu chủ đề`);
}
for (const t of T.tu) {
  assert.match(t.id, /^tu\.[a-z0-9-]+$/); assert.ok(T.CD[t.cd], t.id + ' sai chủ đề ' + t.cd);
  for (const k of ['en', 'vi', 'ex', 'exv']) assert.ok(t[k]?.trim(), t.id + ' thiếu ' + k);
  assert.ok(soChu(t.ex) <= DAI[t.gd], t.id + ' câu quá dài'); assert.match(t.ex, /[.!?]$/, t.id + ' câu thiếu dấu cuối');
  assert.ok(!/—/.test(t.en + t.vi + t.ex + t.exv), t.id + ' có gạch ngang dài');
}
assert.equal(new Set(T.tu.map(t => t.en.toLowerCase() + '|' + t.vi)).size, T.tu.length, 'có mục trùng');
console.log('nội dung ổn:', T.tu.length, 'mục');
