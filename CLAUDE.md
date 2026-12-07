@AGENTS.md

## Design rule: every redesign ships 3 distinct samples

Whenever asked to redesign any section, page or component, do NOT build a single version. First build **3 sample designs** and let the user choose one before touching the live component.

- Put the samples on the preview route `app/dev/` (one labelled block per sample, same pattern as the existing hero previews). Keep the live component unchanged until the user picks.
- The 3 samples must differ from each other in ALL of these:
  1. **Styling**: visual language (e.g. editorial, glass, brutalist, soft/neumorphic, dark technical).
  2. **Layout**: structure and composition (split, centered, bento, full-bleed, stacked, asymmetric).
  3. **Color**: a different palette per sample, not shades of the same one.
  4. **Animation**: a different motion idea per sample (scroll reveal, parallax, hover/magnetic, marquee, staggered entrance). Respect `prefers-reduced-motion`.
- Each sample: **minimalist text** (short headline, one-line lead, 1-2 CTAs, no paragraphs) but **rich in design** (real imagery, depth, texture, considered typography and spacing).
- Use the UI skills before designing: `ui-ux-pro-max`, `design-taste-frontend` (taste skill), `frontend-design`, and `21st-ui-explore`.
- Use real facts only (phone number, location, services already on the site). Do not invent claims such as warranties or turnaround times.
- Verify each sample at desktop and mobile widths before presenting.
- After the user picks one, promote it to the live component and remove or archive the other samples.
