# Xe Ôm English

A 3D browser game for Vietnamese learners of English. You drive a xe ôm, listen to foreign passengers give directions in English, and follow them.

> Game 3D học nghe tiếng Anh: khách chỉ đường, bạn chạy theo.

## Build and test

Building needs Node.js 18+ and no packages.

```bash
npm run build
```

This writes `dist/index.html`, one self-contained file. Open it in a browser to play.

`npm test` builds, then checks the word list, old saves, every mini game, speaking practice, the mock test, the writing corner, real keyboard and touch play, a simulation of three player levels, and the bot rides, up to four at a time *(bot tự chạy cuốc)*. To run it in parts: `node test/tatca.mjs 1/3`, then `2/3` and `3/3`:

```bash
npm install
npx playwright install chromium
npm test
```

Pick a route and an exercise after a build:

```bash
node test/smoke.mjs quan1 goi
```

Check one mini game part, or only the content:

```bash
node test/mini.mjs duong1 veso
```

```bash
npm run check
```

- Routes: `kenh` `quan1` `cholon` `phoco` `hoguom` `tapthe` `dalat` `hoian` `hue` `cantho`
- Exercises: `goi` (find the caller), `giao` (food delivery), `hai` (two stops), `doi` (change of mind), `tien` (giving change)
- Passengers (optional third word): `emma` `brown` `kenji` `sofia` `jack` `priya` `olu` `marie`

## Structure

| Path | What it holds |
|---|---|
| `src/index.html` | Page template; `{{...}}` marks are filled by the build |
| `src/css/` | Fonts and styles |
| `src/js/core.js` | Helpers, comic-style materials, shape builder, post-processing |
| `src/js/people.js` | Motorbike and characters |
| `src/js/maps.js` | Route definitions: **add a new route here** |
| `src/js/city.js` | Roads, houses, landmarks, traffic, pedestrians |
| `src/js/dung.js` | Buildings and scenery specific to each route |
| `src/js/phomoi.js` | Đà Lạt and Hội An scenery |
| `src/js/hue.js` | Huế scenery |
| `src/js/cantho.js` | Cần Thơ scenery |
| `src/js/lang.js` | English content and saved progress: **add new sentences here** |
| `src/js/giaidoan.js` | The five learning stages, vocabulary and scenario registries |
| `src/js/nd1.js` | Stage 1 words: **add vocabulary here** |
| `src/js/nd2.js` | Stage 2 words, same format |
| `src/js/nd3.js` | Stage 3 words, same format |
| `src/js/nd4.js` | Stage 4 words, same format |
| `src/js/chuyen.js` | Four-episode story for each passenger |
| `src/js/kb3.js` | Stage 3 scenes for the four older mini games |
| `src/js/kb4.js` | Stage 4 scenes: branching problem scenes and the five older mini games |
| `src/js/nd5.js` | Stage 5 words, same format |
| `src/js/kb5.js` | Stage 5 scenes for six mini games, and 12 Speaking Part 2 and 3 sets |
| `src/js/bai5.js` | Stage 5 passages: 10 listening, 10 reading |
| `src/js/kb2.js` | Stage 2 scenes for giving directions and lottery tickets |
| `src/js/ngay.js` | Daily goals and streak |
| `src/js/audio.js` | Music, sound effects, English voice |
| `src/js/game.js` | Driving, camera, ride loop |
| `src/js/hoc.js` | Licences, exams, ride exercises, "Ôn 3 phút", adaptive difficulty |
| `src/js/noi.js` | Speaking practice: microphone, word-by-word scoring |
| `src/js/mini.js` | Mini game engine, "Đời phố" and "Từ hôm nay" |
| `src/js/mg-duong.js` | Mini game: giving directions from a map |
| `src/js/mg-veso.js` | Mini game: interpreting for a lottery ticket seller |
| `src/js/mg-cho.js` | Mini game: market shopping (goods and prices in `HANG`) |
| `src/js/mg-rong.js` | Mini game: street vendor (menu in `MONR`, stall levels in `SAP`) |
| `src/js/mg-tuchoi.js` | Mini game: refusing politely (tactful, blunt or accidental yes) |
| `src/js/mg-caphe.js` | Mini game: IELTS-style speaking, Part 1 topics, Part 2 cue cards and Part 3 discussion |
| `src/js/mg-radio.js` | Mini game: listening and reading passages with question sets, plus answer normalizing (`chuanDap`) |
| `src/js/bai4.js` | Stage 4 passages: 14 listening, 14 reading |
| `src/js/mg-suco.js` | Mini game: branching problem-solving dialogues |
| `src/js/thithu.js` | Mock test: 2 listening, 2 reading, 7 speaking questions, resumable |
| `src/js/viet.js` | Writing corner: 24 prompts, charts, model answers, local drafts |
| `src/js/totnghiep.js` | Graduation screen and downloadable picture |
| `src/js/ui.js` | Screens, keyboard/touch input, startup |
| `assets/` | Fonts and route pictures |
| `vendor/three.min.js` | Three.js r160, unmodified |
| `scripts/build.mjs` | Joins everything into one file |

The JS files are **not** ES modules. They share one scope and are joined in the order listed in `scripts/build.mjs`, so a file can use names from the files before it.

> Các file dùng chung một phạm vi, nên thứ tự ghép rất quan trọng. Thêm file mới thì thêm tên vào `MODULES`.

## Adding a mini game

Call `Mini.dk(id, { ten, mo, gd, nv, tao })`. `tao(gd)` returns a list of steps and the engine shows, reads aloud, scores and saves them. Step kinds: `gap` (meet a word), `chon` (choose), `xep` (reorder), `go` (type), `so` (number), `noi` (speak), `gio` (fill a basket), `thu` (choose by politeness; a blunt answer earns half a point), `nut` (branching dialogue), `nhom` (several questions on one passage), `noidai` (long talk with a timer and a self-check list). In `chon`, the first answer is the correct one; the game shuffles them.

> Mini game mới chỉ cần khai báo danh sách bước, phần hiện và chấm đã có sẵn.

## Speaking practice

Press **M** when a passenger chats and say one of the replies, or open **Sổ tay → Luyện nói 5 câu**.

- As a claude.ai artifact the page must declare the `dictation` and `speech` capabilities, besides `db`, `downloads`, `tts`, `ui` and `user`.
- Elsewhere it uses the browser's `SpeechRecognition` (Chrome, Edge, Safari). Without either, the mic controls stay hidden in rides.

## Saved progress

Progress is kept in `localStorage`. When the game runs as a claude.ai artifact, it is also saved to the artifact's database, so it follows you across devices.
