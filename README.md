# Coach Abdo

A free English / Arabic home-workout web app: a two-day program (Lower body, Upper body) and an exercise library with animated GIFs.

## Files
- `index.html`: the page
- `app.js`: how the app works (no need to edit)
- `exercises.js`: **the exercises and the program**. Edit this file to add or change exercises.
- `*.gif`: one animation per exercise
- `sw.js`: keeps an offline copy; it finds the files by itself (no need to edit)
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`: name and icon when added to a phone's home screen

## Add an exercise
1. Upload the GIF to this repository (for example `plank.gif`).
2. In `exercises.js`, copy an existing exercise block, give it a new key (`plank:`), and set `gif:"plank.gif"` and the Arabic (`ar`) and English (`en`) texts.
3. Add it to a day in `prog`: `["plank", 5, "20", "20"]` (key, sets, Arabic reps, English reps).
4. Commit. GitHub Pages updates the site within a minute or two.

---

# Coach Abdo بالعربية

## إضافة تمرين
1. ارفع ملف الـ GIF إلى المستودع.
2. في `exercises.js` انسخ تمريناً موجوداً، وغيّر المفتاح واسم الملف والنصوص بالعربية والإنجليزية.
3. أضفه إلى يوم في `prog`.
4. احفظ (Commit) وسيتحدّث الموقع خلال دقيقة أو دقيقتين.
