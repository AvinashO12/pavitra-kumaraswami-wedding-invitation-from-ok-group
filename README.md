# Wedding Invitation Website

A responsive, animated wedding invitation built with plain HTML, CSS and JavaScript — no build step, no dependencies.

**Features:** tap-the-seal intro, falling petals, family details, two-day event schedule, venue + Google Maps link, live countdown, month calendar, "Add to Calendar" (.ics), photo slideshow with full-screen view, background music.

## Customise (one file)

Open `config.js` and replace the sample names, dates, venue, phone numbers and texts.

- **Photos:** copy images into `images/` and set paths, e.g. `photo: "images/bride.jpg"` and gallery `src: "images/photo_01.jpg"`.
- **Intro background:** set `intro.background: "images/intro-bg.jpg"`. On tap, the image splits in the middle and the two halves slide apart vertically (top goes up, bottom goes down).
- **Hero background photo:** set `hero.background: "images/hero-bg.jpg"`. Use `overlay` (0 to 1) in `intro` or `hero` to darken the photo so text stays readable. Leave `""` for the default look.
- **Photo tips:** portrait or large landscape JPGs under about 500 KB load fastest on phones.
- **Music:** copy an `.mp3` into `audio/` and set `music.src` to `"audio/song.mp3"` (use music you have the rights to).
- **Dates:** update `countdown.target`, `calendarYear`, `calendarMonth`, `highlight`, and `calendarEvent.start/end` (UTC format).

## Run in VS Code

1. Install the **Live Server** extension (Ritwick Dey).
2. `File > Open Folder…` and pick this folder.
3. Right-click `index.html` → **Open with Live Server**.

Alternative (no extension), from the VS Code terminal:

```bash
npx serve .
# or
python -m http.server 5500
```

## Push to GitHub

Create an empty repo on github.com (e.g. `wedding-invitation`), then in the VS Code terminal:

```bash
git init
git add .
git commit -m "Wedding invitation website"
git branch -M main
git remote add origin https://github.com/<your-username>/wedding-invitation.git
git push -u origin main
```

## Host for free

| Option | Steps | Link looks like |
|---|---|---|
| **Vercel** (recommended) | vercel.com → Add New Project → import the GitHub repo → Deploy (Framework: Other) | `name.vercel.app` |
| **Netlify** | app.netlify.com → Add new site → Import from Git (or drag-and-drop the folder) | `name.netlify.app` |
| **GitHub Pages** | Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / root | `username.github.io/wedding-invitation` |
| **Cloudflare Pages** | dash.cloudflare.com → Pages → Connect to Git | `name.pages.dev` |

Every push to `main` redeploys automatically on Vercel, Netlify and Cloudflare.

## Privacy tip

An invitation page lists names, venue and phone numbers publicly. Share the link only with guests, and avoid posting personal numbers you don't want widely visible.
