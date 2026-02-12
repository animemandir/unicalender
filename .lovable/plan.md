# PWA (Installable Web App) Setup

Turn the KGMU Schedule app into an installable Progressive Web App so users can add it to their home screen directly from the browser.

## What You'll Get

- An "Install" button/prompt so users can install the app on their android and Iphone or desktop
- The app will work offline (cached schedule data)
- A proper app icon and splash screen when launching
- Feels like a native app (no browser address bar)

## Implementation Steps

### 1. Install PWA Plugin

Add `vite-plugin-pwa` to the project for automatic service worker generation and manifest handling.

### 2. Configure Vite for PWA

Update `vite.config.ts` to include the PWA plugin with:

- App name: "KGMU Schedule" / "Расписание КГМУ"
- Theme color matching our teal medical theme
- Icons (192x192 and 512x512)
- Offline caching strategy for API responses
- `navigateFallbackDenylist` for `/~oauth` route

### 3. Add PWA Icons

Create app icons in the `public/` folder (192px and 512px versions) using the GraduationCap/medical theme.

### 4. Update index.html

Add mobile-optimized meta tags:

- `apple-mobile-web-app-capable`
- `apple-mobile-web-app-status-bar-style`
- Theme color meta tag
- Apple touch icon link

### 5. Create Install Prompt Component

Add an install banner/button that appears when the app is installable, using the `beforeinstallprompt` browser event. This will show a friendly "Install App" button in the header or as a dismissable banner.

### 6. Offline Support

Configure the service worker to cache:

- All app assets (JS, CSS, HTML)
- API responses (with network-first strategy so fresh data is preferred)

## Technical Details

**Files to create:**

- `public/icon-192.svg` and `public/icon-512.svg` — App icons
- `src/components/InstallPrompt.tsx` — Install button component

**Files to modify:**

- `vite.config.ts` — Add vite-plugin-pwa configuration
- `index.html` — Add PWA meta tags and apple touch icon
- `src/pages/Index.tsx` — Add InstallPrompt component to the UI

**New dependency:**

- `vite-plugin-pwa`