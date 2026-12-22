# Connect-X Brand Assets — V1

Assets created for the selected CX Monogram direction.

## Files
- `logo-dark.svg`: primary logo for dark/navy backgrounds (white wordmark).
- `logo-light.svg`: primary logo for light backgrounds (dark wordmark).
- `logo-monochrome.svg`: white single-color logo for dark surfaces.
- `icon.svg`: transparent CX monogram.
- `favicon.svg`: square navy tile with CX monogram for favicon.
- `app-icon.svg`: high-resolution PWA/app icon SVG.
- `app-icon.png`: 512px raster fallback.
- `favicon-32.png`: 32px visual check/fallback.

All SVG wordmarks are converted to outlines: no font file is needed at runtime.

## React/Vite placement
Copy the SVGs to `frontend/public/branding/`.
Example: `<img src="/branding/logo-light.svg" alt="Connect-X" />` on white navbar.

Do not paste the complete downloaded SVG markup into JSX unless necessary. An `<img>` is enough.

## Palette
- Navy #0B1020
- Ink #111827
- Primary blue #4F5DFA
- Lime #D9FF66
- Canvas #F6F7F3

## Status
Visual vector recreation of the selected concept, not a certified trademark or logo clearance. Review visually at real UI sizes before treating it as final.
