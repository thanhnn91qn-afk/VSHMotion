---
name: vshmotion
description: Use when asked to make, edit, shorten, rebuild or test a video clip (9:16, 16:9, kiosk, tuyên truyền, giáo dục sức khỏe, dự thi) for Bệnh viện Việt Nam - Thụy Điển Uông Bí, or to turn a vsh.org.vn article or a .docx script into a clip.
---

# VSHMotion — clips for Bệnh viện Việt Nam - Thụy Điển Uông Bí

Repo: `E:\DU AN\Video\VSHMotion` (GitHub `thanhnn91qn-afk/VSHMotion`). Full manual:
`HUONG-DAN-TAO-VIDEO.md` — read the section you need, not all of it.

A clip is one JSON script in `scenes/`. Narration length sets each scene's length; the
director (`director.mjs`) fills in style, motif, transition, sound when left blank.

## Workflow

1. Write `scenes/scenes-<topic>.json`: `brand.outName`, scenes with `id`, `kicker`,
   `headline`, `voice`, optional `photo`, `lines`, `chart`, `stat`. Leave `style` blank
   unless there is a reason.
2. `npm test`, then `node build-styles.mjs --scenes=<file> --name=<topic> --stills`
   (16:9: `build-16x9.mjs`, a different `--name`). **Open `build/stills/*.png` and look.**
3. Full build without `--stills` (3–6 min). One build at a time — the machine has ~8 GB RAM.
4. `python tools/look.py out/<outName>.mp4 --out build/look --expect <s> --expect-audio`;
   extract and view frame 0 and a few mid frames.
5. Deliver both `out/<outName>.mp4` and `-silent.mp4`, sending the file to the user.
   Commit and push only when asked.

Duration estimate before TTS: ~4.2 syllables per second of `voice`.

## Page scenes: Canvas, WebGL, three.js (`pages/README.md`)

When a scene needs more than the HTML styles, such as a hand-drawn diagram, a 3D
object or a technical drawing, use `"style": "page", "page": "pages/<name>"`.
- Existing pages: `pages/bang-trang` (whiteboard, Canvas) and `pages/may-chu-3d`
  (server room, three.js).
- New look: pick one of the 99 styles in `pages/CATALOG.md` (★ = suits a hospital
  video). Read its `STYLE.md` and `demo/` in `E:\DU AN\Video\lemo-opuscar\styles\<slug>\`.
  Then write a NEW page in Vietnamese with hospital photos. Never copy the `.md`
  files (CC BY-NC) into the repo. Never ship lemo's demo text, maps or footage.
- Contract: `READY`, `render(tSeconds)` as a pure function of t, `TEXTS(t)` for
  the reading check, `EV` for frame-exact foley. Read the scene from `window.VSH`
  via `/pages/_shared/vsh.js`.
- The build prints `[doc kip]` when text leaves the screen before it can be read.
  Fix that: move the line earlier, cut words or lengthen the voice.
- Every build also writes `out/<outName>.srt` (subtitles timed to the narration).
- Local style notes (Vietnamese, not in git): `pages/style-notes/<slug>.md`, plus
  `_PATTERNS.md`. Its last section lists which styles fit hospital topics.

## Rules for any page or new look

- **Colour:** use one accent with one meaning for the whole clip, for example "the
  step that is new" or "the decision". Things not being discussed fall back to
  neutral grey.
- **How things appear:** an object appears the way its medium makes it — drawn,
  printed, cut, assembled or scanned. Never fade a whole object in. The arrow or
  path comes first; the movement follows it.
- **Motion:** every frame is a pure function of `t` with seeded randomness.
  Characters step at 12 fps; the camera moves smoothly. Nothing holds still for
  more than about 1 s unless the stillness is the point.
- **Camera:** change scenes inside the world — through a shape, a magnifier, a match
  cut. No slides and no cuts to black. Zoom on a log scale, with no overshoot at a
  stop. At the key moment the subject fills at least a third of the frame height.
- **Text:**
  - Subtitles belong to the medium.
  - Hold each line at least max(1.8 s, speech + 0.6 s).
  - Use at most three text levels and one main label at a time.
  - Hang labels from the thing they name, with units.
  - Hold a comparison on screen for at least 2.5 s.
- **Texture:** anchor paper, grain and hatching to the page or the object, never to the
  screen. Line width scales with about zoom^0.6. Set mux grain to 0 when the page
  has its own texture.
- **Sound:**
  - One action gives one sound, and cues come from the same timeline (`EV`).
  - Go silent before the peak; the first sound after the silence is the hit.
  - Start the next scene's sound about 0.5 s early (J-cut).
  - Duck foley under the voice as well as music.
- **Truth:**
  - Compute numbers from the data; never type them in.
  - Use no generated image in place of a real object or place.
  - Use no logos and no real people's likeness.
  - Describe what is measured; never diagnose.
- **No acting by code:** faces and gestures drawn in code look stiff. Show the place,
  silhouettes, hands, or faceless diagram people.

## The user's rules (each was broken once and corrected)

| Rule | Instead |
|---|---|
| Photos only from this hospital: BVVN-TĐUB watermark, vsh.org.vn articles, or files the user put in `anh/` | Never other hospitals (incl. BV Đa khoa tỉnh), never stock photos of hospitals |
| Photo must show what the sentence says | No matching photo → no photo (`plain`, motif or icon), never a people photo as filler |
| No photo and no motif twice in one clip | `npm test` / the build warns — fix, don't ship |
| Real system screenshots hide patient name, record number, BHYT number | Use demo data or mask |
| Every number in `voice` written as words | "hai mươi lăm tháng Chín", not "25/9" |
| "test" / "thử" = ONE clip, new `outName` | Never overwrite a delivered clip; never build the whole set |
| Output goes to the repo's `out/` | Not to `E:\DU AN\Video` |
| Music is generated (`tools/make-music.py`) or royalty-free | No copyrighted tracks |
| TTS server API (`POST /tts {text}` on port 8000) stays as is | Don't change the server to suit the pipeline |

## Common mistakes

- Reusing `--name` across clips or formats: voice and scene caches are per `--name`.
- Editing `voice` and trusting old timing: the cache re-records on text change, but
  re-check the `[tts]` lengths against the plan.
- Claiming done without looking: read stills, frame 0, and `look.py` numbers first.
- `look.py` G3 "end hold" fails on clips whose narration runs to the end — that is fine;
  a `still` stretch over ~3 s inside a scene is not.
- A landscape photo in 9:16 crops the subject out: set `"focus": "76% 50%"`.
