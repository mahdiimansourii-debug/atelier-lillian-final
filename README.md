# Atelier Lillian — Next.js Site

A luxury underground fine-dining site built with Next.js 14 (App Router) and TypeScript.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Pages

- `/` — Homepage (hero + condensed teaser of every section)
- `/concept` — Concept & Story
- `/architecture` — Architecture (strata diagram, depth breakdown, materials)
- `/cuisine` — Cuisine (philosophy, process, full 14-course tasting sequence)
- `/experience` — Guest Experience (4-room descent journey)
- `/vision` — Future Vision (Research Institute, Spice Archive, Botanical Garden, Culinary Academy, Publishing Platform)
- `/reservation` — Reservation (working form UI — wire up the submit handler in `app/reservation/ReservationForm.tsx` to your booking backend or a service like Formspree/Resend)

## Adding real photography

Every image slot on the site is currently a labeled placeholder (dashed border, filename noted inside) rendered by `components/ImagePlaceholder.tsx`. To replace one:

1. Add your photo to `/public/images/` using the exact filename noted in the placeholder label.
2. Open the relevant page file and pass the `src` prop, e.g.:

```tsx
<ImagePlaceholder
  label="Architecture — basalt vaulting, main hall"
  filename="architecture-basalt-hall.jpg"
  src="/images/architecture-basalt-hall.jpg"
  alt="Basalt-vaulted main dining hall lit by a single skylight"
  aspect="4 / 5"
/>
```

### Full shot list (recommended photography brief)

| Filename | Page | Suggested shot |
|---|---|---|
| `architecture-basalt-hall.jpg` | Home, Architecture | Wide shot of the main hall's basalt vaulting |
| `architecture-thermal-diagram.jpg` | Architecture | Cross-section or technical diagram of the thermal system |
| `concept-founding-sketch.jpg` | Concept | Founders' excavation sketch or basalt core sample |
| `concept-lillian-archive.jpg` | Concept | Archival portrait or field journal pages |
| `cuisine-fermentation-cellar.jpg` | Cuisine | Koji/vinegar barrels in the cellar |
| `cuisine-spice-library.jpg` | Cuisine | Archive drawers with field labels |
| `cuisine-sensory-design.jpg` | Cuisine | A plated course under actual dining-room light |
| `experience-pavilion.jpg` | Home, Experience | Entrance pavilion, skylight threshold |
| `experience-corridor.jpg` | Experience | Botanical corridor, moss wall |
| `experience-spice-library.jpg` | Experience | Guests browsing archive drawers |
| `experience-main-hall.jpg` | Experience | Main hall, water table reflection |
| `vision-institute.jpg` | Vision | Research/modeling workspace |
| `vision-archive.jpg` | Vision | Spice archive specimens |
| `vision-garden.jpg` | Vision | Botanical garden, forest floor |
| `vision-academy.jpg` | Vision | Teaching kitchen |
| `vision-publishing.jpg` | Vision | Journal spread or print run |

A note on sourcing: this project intentionally ships with placeholders rather than stock photography pulled from search results, since most such images are copyrighted and not licensed for commercial use. For a fast interim option, royalty-free sources like Unsplash or Pexels can work for early mockups — but original photography of the actual space is strongly recommended before launch, since this brand's entire premise rests on a specific, real physical environment.

## Design system

Color tokens, type scale, and spacing live in `app/globals.css` as CSS custom properties (`--basalt-950`, `--bronze-500`, etc.) — update them there to restyle the whole site consistently.
