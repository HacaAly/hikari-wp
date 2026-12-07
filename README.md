# HIKADO — Hikari Karate Dojo

A single-page website for HIKADO (Hikari Karate Dojo), built as a match-day
broadsheet: warm paper, sumi ink, a single Japanese red, oversized condensed
type, grayscale photography and editorial motion.

The site also includes a private **content studio** at `/admin`. An authorised
editor can replace copy and upload photographs without editing code; Supabase
Authentication, Postgres and Storage provide the login, the content record and
the image bucket. Supabase is optional: without it, the public site uses the
defaults in `src/data/site.ts`.

## Stack

- Vite + React 19 + TypeScript
- Tailwind CSS v4 (design tokens in `src/index.css`)
- GSAP + `@gsap/react` for entrance, scroll and hover motion
- Lucide for icons
- Supabase (optional) for auth, the content row and image uploads

## Run

```bash
npm install
npm run dev
```

The dev server prints its local URL (by default `http://localhost:5173/`).

```bash
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Content sources

| Source | Used for |
| --- | --- |
| `src/data/site.ts` | Defaults and the fallback when Supabase is absent or unavailable |
| Supabase `site_content` row `main` | Content saved by the studio; merged over the defaults |
| Supabase Storage bucket `site-images` | Photographs uploaded in the studio |
| `index.html` | Page title, meta description, Open Graph/Twitter cards, JSON-LD |

Saved content is merged field by field over `src/data/site.ts`. Missing fields
keep their defaults, and arrays (programs, gallery, reasons, paragraphs) are
replaced as a whole. Structural values — the site name, kanji, navigation,
SEO metadata and section labels — always come from the code and `index.html`.

The public page loads the stored row after React mounts. If Supabase is not
configured, unreachable, or the row is empty, visitors see the local defaults.
Changing the browser title or social cards still requires editing `index.html`
and redeploying; the studio does not change SEO metadata.

## Admin content studio (Supabase)

The studio lives at `/admin`. It includes:

- Email/password login through Supabase Auth.
- An allow-list (`site_admins`) checked both in the UI and by row-level security.
- Text editors for every public section: hero, about, values, philosophy,
  programs, why HIKADO, activities, gallery, CTA, contact and footer.
- Add/remove/reorder controls for programs, gallery frames, values, principles,
  reasons and record rows.
- Image uploads resized to 2400px and converted to WebP (JPEG when the browser
  cannot encode WebP) in the browser, stored in the public `site-images` bucket.
  JPG, PNG, WebP, AVIF, HEIC and HEIF sources are accepted; phone photos are
  decoded and converted before upload.
- Validation for missing copy, images and alt text before saving.
- A final content row saved as JSON, so no database migration is needed when
  copy changes.

### 1. Create the Supabase project

Create a project at [supabase.com](https://supabase.com). Note the project URL
and the **anon public** key from **Project Settings → API**. The anon key is
designed to be public in a browser app; row-level security is what protects
writes. Never use or expose the `service_role` key in this project.

### 2. Run the schema

Open **SQL Editor → New query**, paste the entire contents of
[`supabase/schema.sql`](supabase/schema.sql), and run it. The script creates:

- `public.site_content` — one JSON row, publicly readable, admin-writable.
- `public.site_admins` — the editor allow-list, closed to API roles.
- `public.is_site_admin()` — the security-definer check used by policies.
- `site-images` — a public Storage bucket with admin-only write policies.

It is idempotent, so it can be run again to repair a policy.

### 3. Configure the environment

```powershell
Copy-Item .env.example .env.local
```

```bash
cp .env.example .env.local   # macOS / Linux
```

Fill in:

```dotenv
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Restart `npm run dev` after changing environment variables, and rebuild for
production. Vite embeds `VITE_*` values at build time. The public site checks
these values at startup; when they are missing, `/admin` shows a setup screen
and the website keeps using the local defaults.

### 4. Create the editor account

In Supabase, open **Authentication → Users → Add user**. Create an email and
password for the dojo editor. Confirm the email if your project requires it.

Then open the SQL editor and add that user to the allow-list:

```sql
insert into public.site_admins (user_id)
select id
from auth.users
where email = 'editor@example.com'
on conflict (user_id) do nothing;
```

Use the email of the user you just created. To revoke access, delete the row
from `site_admins`. To add another editor, repeat the two steps.

### 5. Sign in and edit

Open `/admin`, sign in with the editor account, edit a section, then press
**Save** (or `Ctrl/Cmd + S`). The public site reads the new row on its next page
load; there is no realtime push.

- The first save creates/overwrites the `main` row.
- The last save wins. Avoid editing the same content in two tabs at once.
- Uploading an image writes it to Storage immediately, but the page is not
  updated until you press **Save**. Cancelling after an upload can leave an
  unused file in the bucket.
- Replacing an image does not delete the previous upload. Clean the bucket
  occasionally if storage usage matters.
- The note in the contact section is intentionally a placeholder. Replace it
  when the address, phone and social details are real.

### Deployment and `/admin`

The studio is a client-side route. Vite dev and preview handle `/admin`, but a
static host needs an SPA fallback so a direct visit to `/admin` serves
`index.html`:

**Netlify** — `public/_redirects`:

```text
/*  /index.html  200
```

**Vercel** — `vercel.json`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

**Apache** — `.htaccess`:

```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

If you cannot add a rewrite, use `/?admin=1` as the studio URL. The app accepts
that query parameter as a fallback. `/admin` remains the canonical route.

### Troubleshooting

| Symptom | Check |
| --- | --- |
| Setup screen still appears | `.env.local` exists, variable names are exact, the dev server was restarted, and production was rebuilt |
| “Not authorised” after login | The auth user's UUID exists in `public.site_admins`; then sign out and back in |
| Save fails with an RLS error | Run `supabase/schema.sql`; confirm the `site_content` policies and grants |
| Upload fails | The `site-images` bucket exists, is public, and has the storage policies from the schema |
| `/admin` is a 404 in production | Add the SPA rewrite above, or use `/?admin=1` |
| Saved copy does not appear | Hard-refresh; confirm the `main` row in `site_content`; check the browser console and network tab |
| Sign-in says email is not confirmed | Confirm the user in Supabase Authentication, or disable confirmation for this private project |
| Forgot password | Reset the user from Supabase Authentication, or add a password-reset flow later |

### Security notes

- The anon key is public by design. RLS and Storage policies enforce who can
  write; the UI check is a convenience, not the security boundary.
- `site_admins` has RLS enabled with no API policies and no grants to `anon` or
  `authenticated`. Manage it from the SQL editor.
- Never put `service_role` in a `VITE_*` variable. Anything prefixed with
  `VITE_` is bundled into the public JavaScript.
- Public visitors can read the content row and images, but cannot write.
- The studio sets `noindex, nofollow` while it is open and is not linked from
  the public navigation.

## Edit content in code (fallback)

Everything the studio edits also lives in `src/data/site.ts`:

| What | Where |
| --- | --- |
| Nav labels and anchors | `site.nav` |
| Hero headline, subheadline, CTAs, image | `site.hero` |
| About copy, values, record rows | `site.about` |
| Philosophy statement and principles | `site.philosophy` |
| Values | `site.values` |
| Programs, descriptions, preview images | `site.programs` |
| Why HIKADO reasons and marquee words | `site.why`, `site.reasons` |
| Activities and achievements note | `site.activities` |
| Gallery items, captions, aspect ratios | `site.gallery` |
| CTA copy and background image | `site.cta` |
| Address, WhatsApp, email, Instagram, map | `site.contact` |
| Footer statement and legal line | `site.footer` |

Images live in `public/images/` and are referenced as `/images/<file>`. Prefer
WebP, roughly 1600–2000px on the long edge. The current photography is licensed
stock standing in for real dojo photography — see `CREDITS.md`.

Once Supabase content exists, it overrides matching fields in these defaults.
Changing `src/data/site.ts` does not override the saved row; edit through the
studio, or clear/replace the row in Supabase.

## Placeholders — replace before launch

The build deliberately does **not** invent dojo facts. The following are
clearly marked placeholders:

- Street address and map link (`site.contact.addressLines`, `mapUrl`, `mapLabel`)
- WhatsApp number and link (`whatsappDisplay`, `whatsappHref`)
- Email address (`email`, `emailHref`)
- Instagram handle and link (`instagramHandle`, `instagramHref`)
- Founded year, instructor, affiliation and record values (`site.about.record`)
- Competition results, gradings and milestones (`site.activities.achievementNote`)
- Exact schedules, eligibility and fees (program note)
- Public site URL used by canonical, Open Graph and Twitter metadata
  (`index.html` — currently `https://hikado.example/`)

Replace them through `/admin` once Supabase is connected, or in
`src/data/site.ts` if you are not using the studio. The public site is not ready
for launch while placeholder facts remain.

## Structure

```
src/
  admin/         content studio: auth, editor, validation, image upload
  components/    one component per section plus shared Logo, Seal, Lightbox
  content/       public site content provider (Supabase + local fallback)
  data/site.ts   typed defaults and editable content
  hooks/         shared reveal animation
  lib/           GSAP, smooth scrolling, Supabase client and content repository
  index.css      tokens, typography, section and motion styles
  App.tsx        public page composition + lazy /admin route
public/images/   optimized WebP photography + OG image
supabase/        schema.sql for the content studio
```

Design decisions and guardrails are documented in `DESIGN.md`; product truth
and constraints live in `PRODUCT.md`. The surface brief is in
`.impeccable/surfaces/route.md`.

## Accessibility and motion

- Semantic landmarks, one `h1`, a skip link and visible focus rings.
- Mobile menu and lightbox trap focus, close on Escape and return focus.
- Lightbox supports ArrowLeft/ArrowRight navigation.
- Collapsed program panels are removed from the tab order with `inert`.
- Every GSAP animation is wrapped in `gsap.matchMedia()` and has a
  `prefers-reduced-motion` equivalent; content is never hidden behind motion.
- Photography is decorative or described; repeated images use empty alt text.
- The studio validates image alt text and uses visible labels on every field.
- The studio is marked `noindex, nofollow` while open.
- The oversized footer wordmark is decorative (`aria-hidden`) and intentionally
  faint; it carries no information.
- No horizontal scroll at 320px–1920px.

## Performance notes

- Hero image is preloaded with `fetchpriority="high"`; other images are lazy.
- Program preview images are warmed on desktop after the hero settles.
- Photography is WebP (about 1.2 MB total) and fonts use `display=swap`.
- The Supabase client, studio and editor are lazy-loaded; public visitors do not
  download the admin bundle.
- Uploaded images are resized and compressed in the browser before Storage.
- Production JS is split into a public bundle and an admin chunk.
