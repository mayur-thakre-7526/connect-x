# Connect-X selected CX monogram — revision v2

This is a hand-traced vector approximation of the *last screenshot the user selected* (bold angular blue C plus bright lime X), NOT the previous rounded-C logo. The image reference is raster, so path geometry and wordmark contours are approximations, not the original designer's vector curves. Text is converted to outlined paths from an Inter Display style, so no font installation is needed at runtime.

## Assets
- logo-dark.svg — transparent, white wordmark; use on dark navy background
- logo-light.svg — transparent, dark wordmark; blue C and darker lime X for contrast on white background
- logo-monochrome.svg — all-white mark/wordmark for monochrome use
- icon.svg — transparent selected CX symbol
- favicon.svg — CX symbol on navy 64 × 64 tile

## Installation in existing Vite React app
Extract this folder into `frontend/public/branding/` (replace older files of matching names). Existing React imports and logo src URLs remain unchanged:
- On home (dark): `/branding/logo-dark.svg`
- On other pages (light): `/branding/logo-light.svg`
- Hero icon: `/branding/icon.svg`
- Favicon: `/branding/favicon.svg`

After replacing, hard refresh with Ctrl+Shift+R (also clear favicon cache if needed). No updates to Hero/Navbar/Footer JSX/CSS should be necessary if these paths were already used.

## Verification
Check current home navbar (dark), `/login` light navbar, both footers, the hero sample icon, and favicon at 16px and 32px. Keep the sample project label honest. Test 375px/320px before approval.
