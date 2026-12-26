# Xe Ôm English

A 3D browser game for Vietnamese learners of English. You drive a xe ôm, listen to foreign passengers give directions in English, and follow them.

> Game 3D học nghe tiếng Anh: khách chỉ đường, bạn chạy theo.

## Build and test

Building needs Node.js 18+ and no packages.

```bash
npm run build
```

This writes `dist/index.html`, one self-contained file. Open it in a browser to play.

The smoke test opens the game in Chromium and lets the built-in bot finish one ride *(bot tự chạy một cuốc)*:

```bash
npm install
npx playwright install chromium
npm test
```

Pick a route and an exercise after a build:

```bash
node test/smoke.mjs quan1 goi
```

- Routes: `kenh` `quan1` `cholon` `phoco` `hoguom` `tapthe` `dalat` `hoian` `hue`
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
| `src/js/lang.js` | English content and saved progress: **add new sentences here** |
| `src/js/audio.js` | Music, sound effects, English voice |
| `src/js/game.js` | Driving, camera, ride loop |
| `src/js/hoc.js` | Licences, exams, ride exercises, "Ôn 3 phút", adaptive difficulty |
| `src/js/noi.js` | Speaking practice: microphone, word-by-word scoring |
| `src/js/ui.js` | Screens, keyboard/touch input, startup |
| `assets/` | Fonts and route pictures |
| `vendor/three.min.js` | Three.js r160, unmodified |
| `scripts/build.mjs` | Joins everything into one file |

The JS files are **not** ES modules. They share one scope and are joined in the order listed in `scripts/build.mjs`, so a file can use names from the files before it.

> Các file dùng chung một phạm vi, nên thứ tự ghép rất quan trọng. Thêm file mới thì thêm tên vào `MODULES`.

## Speaking practice

Press **M** when a passenger chats and say one of the replies, or open **Sổ tay → Luyện nói 5 câu**.

- As a claude.ai artifact the page must declare the `dictation` and `speech` capabilities, besides `db`, `downloads`, `tts`, `ui` and `user`.
- Elsewhere it uses the browser's `SpeechRecognition` (Chrome, Edge, Safari). Without either, the mic controls stay hidden in rides.

## Saved progress

Progress is kept in `localStorage`. When the game runs as a claude.ai artifact, it is also saved to the artifact's database, so it follows you across devices.
