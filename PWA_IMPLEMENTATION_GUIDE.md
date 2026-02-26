# PWA Implementation Guide

## Quick Start

Your project now has all the core PWA files set up. Follow these steps to complete the setup:

### Step 1: Add App Icons

Place your app icons in `public/icons/`:

```
public/icons/
├── icon-192x192.png          (192x192, square logo)
├── icon-512x512.png          (512x512, splash screen)
├── icon-maskable-192x192.png (192x192, adaptive icon)
├── icon-maskable-512x512.png (512x512, adaptive icon)
├── screenshot-1.png          (540x720, mobile screenshot)
└── screenshot-2.png          (1280x720, desktop screenshot)
```

**Icon Requirements:**

- Format: PNG with transparency
- Maskable icons: Leave 45px safe zone around edges for adaptive icon backgrounds
- Screenshots: Show key app features

### Step 2: Update Branding

Edit `public/manifest.json` to match your branding:

- Update theme colors
- Add integration links
- Customize app shortcuts

### Step 3: Test Service Worker

1. Run your development server:

   ```bash
   npm run dev
   ```

2. Open Chrome DevTools (F12) and go to Application tab
3. Check that Service Worker is registered (should show "sw.js")
4. Verify manifest is loading correctly

### Step 4: Test Installation

1. Look for install prompt in address bar
2. Allow installation
3. App should appear in installed apps
4. Launch from home screen/desktop

### Step 5: Test Offline Mode

1. Go to DevTools → Application → Service Workers
2. Check "Offline" checkbox
3. Navigate around the site - should work offline
4. Check Network tab to verify caching

## Adding PWA Components to Your App

### Example 1: Add Install Prompt to Navbar

```tsx
// In your Navbar component
import { PWAStatus } from "@/components/PWAStatus";

export const Navbar = () => {
  return (
    <nav className="flex items-center justify-between">
      {/* ... other navbar content ... */}
      <PWAStatus />
    </nav>
  );
};
```

### Example 2: Detect Installation Status

```tsx
import { usePWAInstall } from "@/hooks/use-pwa-install";

export const MyComponent = () => {
  const { isInstalled, isInstallable, promptInstall } = usePWAInstall();

  return (
    <div>
      {isInstalled && <p>App is installed!</p>}
      {isInstallable && <button onClick={promptInstall}>Install App</button>}
    </div>
  );
};
```

### Example 3: Use Online Status

```tsx
import { useOnline } from "@/hooks/use-online";

export const MyComponent = () => {
  const isOnline = useOnline();

  return (
    <div>
      {isOnline ? (
        <p>You're online</p>
      ) : (
        <p>You're offline - showing cached content</p>
      )}
    </div>
  );
};
```

### Example 4: Show PWA Info Panel

```tsx
import { PWAInfo } from "@/components/PWAStatus";

export const SettingsPage = () => {
  return (
    <div>
      <h1>Settings</h1>
      <PWAInfo />
    </div>
  );
};
```

## Advanced: Sending Notifications

```tsx
import { PWA } from "@/lib/pwa";

// Request permission if needed
const sendNotification = async () => {
  await PWA.sendNotification("New Quote Available!", {
    body: "Your quote request has been approved",
    tag: "quote-notification",
    requireInteraction: true,
  });
};
```

## Advanced: Background Sync

To enable background sync for offline form submissions:

1. Update `src/App.tsx`:

```tsx
const registerSyncEvent = async (event: string) => {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.getRegistration();
    await registration?.sync.register(event);
  }
};
```

2. In your form component:

```tsx
const handleFormSubmit = async (data) => {
  if (navigator.onLine) {
    // Submit immediately if online
    await submitForm(data);
  } else {
    // Queue for sync when back online
    await registerSyncEvent("sync-quotes");
  }
};
```

3. Update `public/sw.js` sync handler:

```javascript
self.addEventListener("sync", (event) => {
  if (event.tag === "sync-quotes") {
    event.waitUntil(
      // Implement your sync logic here
      submitQueuedQuotes(),
    );
  }
});
```

## Configuration

Edit `src/lib/pwa-config.ts` to customize:

- App name, version, description
- Cache size limits
- Feature toggles
- Analytics tracking

## Deployment Checklist

- [ ] All icons added to `public/icons/`
- [ ] Manifest.json updated with correct colors and name
- [ ] Domain updated in `pwa-config.ts`
- [ ] Service Worker tested in DevTools
- [ ] Installation tested on mobile
- [ ] Offline functionality verified
- [ ] HTTPS enabled on production (required for PWA)
- [ ] Lighthouse PWA audit passing

## Lighthouse PWA Audit

Run in Chrome DevTools to verify:

1. Right-click → Inspect → Lighthouse
2. Select "PWA" category
3. Run audit
4. All metrics should pass (green)

## Troubleshooting

### Service Worker not appearing

- Make sure to refresh page twice
- Check HTTPS on production (HTTP allowed only on localhost)
- Check browser console for errors

### Cache issues

- Use `PWA.clearCache()` to manually clear
- Update cache version in `sw.js` to force refresh
- Check DevTools → Application → Cache Storage

### Icons not showing

- Verify icon files exist in `public/icons/`
- Check file formats (PNG recommended)
- Verify paths in `manifest.json`

### Install button not appearing

- Must be HTTPS on production
- Must be accessed from main domain (not subdomain)
- Some browsers require more interaction before showing prompt

## Additional Resources

- [MDN PWA Documentation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Web.dev PWA Guide](https://web.dev/progressive-web-apps/)
- [Chrome DevTools - Service Workers](https://developer.chrome.com/docs/devtools/progressive-web-apps/)
- [WebAppManifest Spec](https://www.w3.org/TR/appmanifest/)

## File Structure

```
project/
├── public/
│   ├── manifest.json          # PWA metadata
│   ├── sw.js                  # Service Worker
│   └── icons/                 # App icons
│       ├── icon-192x192.png
│       ├── icon-512x512.png
│       └── ... (other icons)
├── src/
│   ├── lib/
│   │   ├── pwa.ts            # PWA utilities
│   │   └── pwa-config.ts     # Configuration
│   ├── hooks/
│   │   ├── use-pwa-install.ts # Install prompt hook
│   │   └── use-online.ts      # Online status hook
│   ├── components/
│   │   └── PWAStatus.tsx      # PWA UI components
│   └── main.tsx              # Service Worker registration
└── index.html                 # PWA meta tags
```

## Next Steps

1. Generate or design your app icons
2. Deploy to production with HTTPS
3. Test install flow on mobile devices
4. Monitor user installations and engagement
5. Add notification support for important events
