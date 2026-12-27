# shantanu panchal — portfolio

Minimal personal site. Vite + React + TypeScript + Tailwind v4.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to dist/
```

## Editing

- **All page content** (about, experience, projects, links): `src/content.ts`
- **Photo / resume**: replace `public/profile.jpg` and `public/resume.pdf`
- **Blog posts**: add a markdown file to `src/content/blog/` — copy `_template.md`,
  drop the underscore. The filename becomes the URL (`my-post.md` → `/blog/my-post`).
  Files starting with `_` are ignored.

## Sounds

Clicks play short UI sounds from [sensory-ui](https://www.sensory-ui.com), synthesized
live with the Web Audio API (no audio files). Wiring is in `src/components/Sounds.tsx`:

- Every link and button plays `interaction.tap` automatically.
- Give an element a different cue with `data-sound="<role>"` (e.g. `overlay.expand`),
  or silence it with `data-sound="none"`. Roles: `src/components/sensory-ui/config/sound-roles.ts`.
- Change the sound pack or volume in `SoundProvider` (`theme: "crisp"`; packs: soft, aero,
  arcade, organic, glass, industrial, minimal, retro, crisp).
- Visitors can mute with the speaker icon in the nav (remembered). Sound is off for anyone
  with "reduce motion" turned on.

`src/components/sensory-ui/` is the library's core, copied unmodified from
[shadcn-labs/sensory-ui](https://github.com/shadcn-labs/sensory-ui) at commit `1ff9781` (MIT).
Don't edit it; to update, re-download those files from a newer commit.

## Deploying (free)

**Vercel** → push to GitHub, import the repo at vercel.com/new. It detects Vite;
the site goes live at `<project-name>.vercel.app`. `vercel.json` handles routing for `/blog/*`.

**Netlify** → import the repo at app.netlify.com, build command `npm run build`,
publish directory `dist`. Live at `<site-name>.netlify.app`. `public/_redirects` handles routing.
