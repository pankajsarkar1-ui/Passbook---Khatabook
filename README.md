# ClearBook case study website

A plain static site: no build step, no framework.

```
index.html     all 22 boards, in chapter order
styles.css     page layout (header, chapters, board frames)
script.js      scales each full-size board to the screen width
assets/img     every picture (story frames, app screens, stall photos, logos)
assets/fonts   Satoshi (headings and board text)
```

## Edit

Open `index.html` in any code editor. Each board starts with a comment such as

```
<!-- ======================= 2. Define / The goal (Goal) ======================= -->
```

Change the text in place. Boards are drawn at full size (1920 px wide) and scaled
down in the browser, so keep their `left`, `top`, `width` and `height` values in px.
To swap a picture, replace the file in `assets/img` with one of the same name.

Preview locally by opening `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy on Vercel

Option 1: on vercel.com, choose Add New > Project, then drag this folder in.
Option 2: push this folder to a GitHub repo and import it in Vercel.

Framework preset: **Other**. Build command: none. Output directory: `.` (the root).
