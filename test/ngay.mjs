// Kiểm chuỗi ngày bằng ngày giả, không cần trình duyệt
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const N = vm.runInNewContext(`let gio = '2027-01-01'; const laO = o => !!o && typeof o === 'object', homNay = () => gio, Save = { d: { money: 0, ngay: { d: '' } }, put() { } }, tien = n => n + '';
function ngayMoi() { if (Save.d.ngay.d !== gio) Save.d.ngay = { d: gio, cuoc: 0, mini: 0, on: 0, tu: 0 }; return Save.d.ngay; }
${readFileSync(new URL('../src/js/ngay.js', import.meta.url), 'utf8').replace("'use strict';", '')}
({ Ngay, Save, den: d => { gio = d; } })`);
const { Ngay, Save, den } = N, dat = d => Ngay.dat(d), chuoi = d => Ngay.chuoi(d);
assert.equal(chuoi('2027-01-01'), 0);
dat('2027-01-01'); dat('2027-01-02'); assert.equal(chuoi('2027-01-02'), 2);
assert.equal(chuoi('2027-01-04'), 2);               // nghỉ 1 ngày: còn giữ
dat('2027-01-04'); assert.equal(chuoi('2027-01-04'), 3);
assert.equal(chuoi('2027-01-06'), 0);               // nghỉ lần hai trong 7 ngày: mất
assert.equal(dat('2027-01-04'), false); assert.equal(chuoi('2027-01-04'), 3); // đạt lại cùng ngày: không cộng
assert.equal(dat('2027-01-02'), false); assert.equal(chuoi('2027-01-02'), 3); // đồng hồ lùi: không đổi gì
dat('2027-01-06'); assert.equal(chuoi('2027-01-06'), 1); // mất chuỗi thì bắt đầu lại từ 1
for (let i = 7; i <= 10; i++) dat('2027-01-' + String(i).padStart(2, '0')); dat('2027-01-12'); assert.equal(chuoi('2027-01-12'), 6); // hơn 7 ngày sau: được nghỉ tiếp
Save.d.chuoi = { n: 9, d: '2027-02-28', nghi: '' }; dat('2027-03-01'); assert.equal(chuoi('2027-03-01'), 10); // qua tháng
for (const x of [null, 'x', { n: 3, d: 'hôm qua' }]) { Save.d.chuoi = x; assert.equal(chuoi('2027-01-01'), 0); }
// qua nửa đêm: việc tính vào ngày làm xong; đủ ba mục mới đạt, thưởng một lần
Save.d.chuoi = null; Save.d.money = 0; den('2027-05-01'); Ngay.ghi('cuoc'); Ngay.ghi('cuoc'); Ngay.ghi('mini'); den('2027-05-02'); Ngay.ghi('on'); assert.equal(Ngay.du(), false); assert.equal(chuoi(), 0);
Ngay.ghi('cuoc'); Ngay.ghi('cuoc'); Ngay.ghi('mini'); assert.equal(Ngay.du(), true); assert.deepEqual([chuoi(), Save.d.money, Ngay.moi], [1, 20, 1]);
Ngay.ghi('mini'); den('2027-05-01'); for (const k of ['cuoc', 'cuoc', 'mini', 'on']) Ngay.ghi(k); assert.deepEqual([chuoi(), Save.d.money], [1, 20]);
console.log('chuỗi ngày ổn');
