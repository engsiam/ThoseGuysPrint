/**
 * PWA Configuration
 * Central place to manage PWA settings
 */

export const PWAConfig = {
  // App Information
  app: {
    name: "ThoseGuysPrint",
    shortName: "ThoseGuysPrint",
    description:
      "High-quality, fully personalized custom apparel crafted for 100% client satisfaction.",
    url: "https://thosegguysprint.com", // Update with your domain
    version: "1.0.0",
  },

  // Cache Configuration
  cache: {
    name: "tgp-v1", // Change version to clear cache on update
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    maxSize: 50 * 1024 * 1024, // 50MB
  },

  // Service Worker
  serviceWorker: {
    path: "/sw.js",
    scope: "/",
  },

  // Icons paths
  icons: {
    favicon: "/favicon.ico",
    apple: "/icons/icon-192x192.png",
    icon192: "/icons/icon-192x192.png",
    icon512: "/icons/icon-512x512.png",
    maskable192: "/icons/icon-maskable-192x192.png",
    maskable512: "/icons/icon-maskable-512x512.png",
  },

  // Theme colors
  theme: {
    primary: "#000000",
    background: "#ffffff",
    statusBar: "black-translucent",
  },

  // Features to enable
  features: {
    enableInstallPrompt: true,
    enableNotifications: true,
    enableBackgroundSync: false, // Set to true when implementing sync
    enableOfflineSupport: true,
    enableCaching: true,
  },

  // Analytics (optional)
  analytics: {
    trackInstalls: false,
    trackErrors: false,
  },
};

export type PWAConfig = typeof PWAConfig;

// Helper function to get cache name for version
export const getCacheName = (): string => {
  return PWAConfig.cache.name;
};

// Helper function to check if PWA is enabled
export const isPWAEnabled = (): boolean => {
  return "serviceWorker" in navigator && "caches" in window;
};

// Helper function to log PWA events
export const logPWAEvent = (
  event: string,
  data?: Record<string, unknown>,
): void => {
  if (process.env.NODE_ENV === "development") {
    console.log(`[PWA] ${event}`, data);
  }
};

export default PWAConfig;
