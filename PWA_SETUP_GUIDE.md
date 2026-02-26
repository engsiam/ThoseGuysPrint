# Progressive Web App (PWA) Setup Guide

## Overview

This project is now configured as a Progressive Web App (PWA), enabling users to:

- ✅ Install the app on their home screen
- ✅ Work offline with cached content
- ✅ Receive push notifications
- ✅ Faster load times with intelligent caching
- ✅ Native app-like experience

## Files Created/Modified

### New Files

1. **`public/manifest.json`** - PWA manifest defining app metadata, icons, and shortcuts
2. **`public/sw.js`** - Service Worker handling caching and offline functionality
3. **`src/lib/pwa.ts`** - PWA utility functions for easy integration

### Modified Files

1. **`index.html`** - Added PWA meta tags and manifest link
2. **`src/main.tsx`** - Service Worker registration

## PWA Features

### 1. Installation

Users can install the app on their device:

- **Desktop**: Click the install icon in browser address bar
- **Mobile**: "Add to Home Screen" from browser menu
- **iOS**: "Add to Home Screen" from Safari share menu

### 2. Offline Support

The Service Worker implements a **network-first strategy**:

- First attempts to fetch from network
- Falls back to cached version if offline
- Caches successful responses automatically

### 3. Caching Strategy

- **Essential files** cached on install: `/`, `/index.html`, `/manifest.json`
- **Dynamic caching**: Pages and assets cached on first visit
- **Cache cleanup**: Old versions removed on updates

### 4. App Icons

Add your app icons to `public/icons/`:

- `icon-192x192.png` - Standard icon (192x192)
- `icon-512x512.png` - Splash screen icon (512x512)
- `icon-maskable-192x192.png` - Adaptive icon (192x192)
- `icon-maskable-512x512.png` - Adaptive icon (512x512)
- `screenshot-1.png` - Mobile screenshot (540x720)
- `screenshot-2.png` - Desktop screenshot (1280x720)

### 5. App Shortcuts

Pre-configured shortcuts:

- **View Products** - Quick access to product catalog
- **Contact Us** - Direct access to contact form

## Using PWA Utilities

```typescript
import { PWA } from "@/lib/pwa";

// Check if app is installed
if (PWA.isInstalled()) {
  console.log("App is running in standalone mode");
}

// Check online status
if (PWA.isOnline()) {
  console.log("Currently online");
}

// Listen for online/offline changes
PWA.onOnlineStatusChange((isOnline) => {
  console.log(isOnline ? "Back online" : "Offline");
});

// Get cache info
const cacheInfo = await PWA.getCacheInfo();
console.log(`Using ${cacheInfo.percentage.toFixed(2)}% of storage`);

// Check for updates
await PWA.checkForUpdates();

// Send notifications
await PWA.sendNotification("New order received!", {
  body: "Order #12345 has been processed",
  tag: "order-notification",
});

// Clear cache (for debugging)
await PWA.clearCache();
```

## Service Worker Events

### Install Event

Runs on first install and new version deployment. Caches essential files.

### Activate Event

Runs when new Service Worker becomes active. Cleans up old caches.

### Fetch Event

Intercepts all fetch requests. Implements network-first caching strategy.

### Sync Event (Background Sync)

Placeholder for syncing data when connection is restored. Useful for:

- Quote requests
- Order submissions
- Form data

### Push Event

Placeholder for push notifications. Requires:

- User permission
- Backend push service

## Background Sync (Optional)

To enable background sync for quote requests:

1. Update `src/App.tsx` to register sync:

```typescript
if ("serviceWorker" in navigator) {
  const registration = await navigator.serviceWorker.getRegistration();
  await registration?.sync.register("sync-quotes");
}
```

2. Implement sync handler in `public/sw.js` sync event

## Deployment Checklist

- [ ] Add app icons to `public/icons/`
- [ ] Update manifest.json with correct brand colors
- [ ] Test on Chrome DevTools (Application > Service Workers)
- [ ] Test offline functionality
- [ ] Verify installation on mobile/desktop
- [ ] Test on both HTTP and HTTPS (PWA requires HTTPS in production)
- [ ] Generate app screenshots for manifest

## Testing PWA Locally

1. **Chrome DevTools**:
   - Open DevTools → Application → Manifest
   - View Service Worker status
   - Simulate offline mode

2. **Browser Installation**:
   - Look for install prompt in address bar
   - Click to install

3. **Mobile Testing**:
   - Use Chrome DevTools device sync
   - Or test on actual mobile device

## Updates and Cache Busting

When you deploy new versions:

1. Service Worker checks for updates automatically
2. New SW activates when detected
3. Update manifest version for cache busting

The current cache name is `tgp-v1`. To force update:

- Change to `tgp-v2` in both `public/sw.js` and `public/manifest.json`

## Browser Support

- ✅ Chrome/Edge 40+
- ✅ Firefox 44+
- ✅ Safari 11.1+ (iOS 12+)
- ✅ Samsung Internet 4+

## Security Notes

- PWA requires HTTPS in production (HTTP allowed for localhost)
- Manifest must be served with `Content-Type: application/json`
- Service Worker scope affects which paths it can control

## Lighthouse PWA Audit

Run Lighthouse in Chrome DevTools to verify:

- [ ] Web app manifest exists
- [ ] Service worker installed
- [ ] Installable on home screen
- [ ] Offline support
- [ ] HTTPS enabled
