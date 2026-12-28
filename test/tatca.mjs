// Chạy mọi phần kiểm tra, nhiều nhất bốn phần một lúc. Phần nào hỏng thì in ra và thoát mã 1.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const V = [['noidung'], ['ngay'], ['smoke', 'kenh'], ['smoke', 'hue'], ['smoke', 'cantho', 'doi'], ['cung', 'cantho', 'nang'], ['cung', 'cantho', 'duong'], ['cung', 'hue', 'duong'], ['thi', 'pc'], ['thi', 'dt'], ['speaking'], ['khach'], ['luu'], ['bai'], ['thithu', 'pc'], ['thithu', 'dt'], ['viet', 'pc'], ['viet', 'dt'], ['nguoichoi', '75'], ['nguoichoi', '60'], ['nguoichoi', '90'], ...['pc', 'dt'].flatMap(m => [['that', m, 'vao'], ['that', m, 'veso', 'dicho', 'hangrong'], ['that', m, 'tuchoi', 'suco', 'radio'], ['that', m, 'caphe']]), ...['duong1', 'duong2', 'pho', 'phodt', 'hoc', 'hocdt', 'khung', 'khungdt', 'noi', 'veso', 'vesodt', 'cho', 'chodt', 'rong', 'rongdt', 'gd2', 'tuchoi', 'tuchoidt', 'caphe', 'caphedt', 'cfmic', 'suco', 'sucodt', 'radio', 'radiodt', 'gd4', 'gd5'].map(p => ['mini', p])];
const [i, n] = (process.argv[2] || '1/1').split('/').map(Number); V.splice(0, V.length, ...V.filter((_, j) => j % n === i - 1)); // node test/tatca.mjs 1/3: chỉ chạy một phần ba
let hong = 0;
const chay = ([f, ...a]) => new Promise(xong => { let ra = ''; const t = Date.now(), c = spawn(process.execPath, [fileURLToPath(new URL(f + '.mjs', import.meta.url)), ...a]); c.stdout.on('data', d => ra += d); c.stderr.on('data', d => ra += d); c.on('close', m => { if (m) hong++; console.log(`${m ? 'HỎNG' : 'ok  '} ${[f, ...a].join(' ')} (${Math.round((Date.now() - t) / 1000)} giây)${m ? '\n' + ra : ''}`); xong(); }); });
await Promise.all([0, 1, 2, 3].map(async () => { while (V.length) await chay(V.shift()); }));
console.log(hong ? `${hong} phần hỏng` : 'tất cả đều ổn'); process.exit(hong ? 1 : 0);
