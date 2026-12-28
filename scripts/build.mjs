// Ghép src/ + assets/ + vendor/ thành một file dist/index.html chạy độc lập.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const text = p => readFile(new URL(p, root), 'utf8');
const b64 = async p => (await readFile(new URL(p, root))).toString('base64');

// Thứ tự quan trọng: các file dùng chung một phạm vi, file sau dùng tên khai báo ở file trước.
const MODULES = ['core', 'people', 'maps', 'city', 'dung', 'phomoi', 'hue', 'cantho', 'lang', 'chuyen', 'giaidoan', 'ngay', 'nd1', 'nd2', 'nd3', 'nd4', 'nd5', 'audio', 'game', 'hoc', 'noi', 'mini', 'mg-duong', 'mg-veso', 'mg-cho', 'mg-rong', 'mg-tuchoi', 'mg-caphe', 'mg-radio', 'bai4', 'bai5', 'mg-suco', 'thithu', 'viet', 'totnghiep', 'kb2', 'kb3', 'kb4', 'kb5', 'ui'];
// Ảnh chọn cung đường, tên trùng khoá trong MAPS (src/js/maps.js).
const MAP_IMAGES = ['cantho', 'cholon', 'dalat', 'hoguom', 'hoian', 'hue', 'kenh', 'phoco', 'quan1', 'tapthe'];

let fonts = await text('src/css/fonts.css');
for (const [ref, file] of [...fonts.matchAll(/url\(\.\.\/\.\.\/(assets\/fonts\/[^)]+)\)/g)])
  fonts = fonts.replace(ref, `url(data:font/woff2;base64,${await b64(file)})`);

const images = await Promise.all(MAP_IMAGES.map(async k => `${k}:'data:image/jpeg;base64,${await b64(`assets/maps/${k}.jpg`)}'`));
const modules = await Promise.all(MODULES.map(m => text(`src/js/${m}.js`)));

const parts = {
  FONTS: fonts,
  STYLE: (await text('src/css/style.css')).replace(/\n$/, ''),
  THREE: await text('vendor/three.min.js'),
  GAME: `window.ANH={${images.join()}};\n${modules.join('\n')}`,
};
// Thay bằng hàm để ký tự $ trong code không bị hiểu nhầm là mẫu thay thế.
const html = (await text('src/index.html')).replace(/\{\{(FONTS|STYLE|THREE|GAME)\}\}/g, (_, k) => parts[k]);

await mkdir(new URL('dist/', root), { recursive: true });
await writeFile(new URL('dist/index.html', root), html);
console.log(`dist/index.html  ${(Buffer.byteLength(html) / 1e6).toFixed(2)} MB  sha256 ${createHash('sha256').update(html).digest('hex')}`);
