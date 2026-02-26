// PWA Utilities and helpers
export const PWA = {
  /**
   * Check if the app is running as a PWA (installed)
   */
  isInstalled: (): boolean => {
    if (typeof window === "undefined") return false;

    // Check for display mode
    const isDisplayStandalone =
      (window.navigator as any).standalone === true ||
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: fullscreen)").matches;

    return isDisplayStandalone;
  },

  /**
   * Request install prompt on supported browsers
   */
  requestInstall: (deferredPrompt: any) => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choice: any) => {
        if (choice.outcome === "accepted") {
          console.log("User accepted PWA installation");
        }
        deferredPrompt = null;
      });
    }
  },

  /**
   * Update service worker when new version is available
   */
  checkForUpdates: async () => {
    if ("serviceWorker" in navigator) {
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          await registration.update();
          console.log("Service Worker updated");
        }
      } catch (error) {
        console.error("Failed to check for updates:", error);
      }
    }
  },

  /**
   * Send notification if service worker supports it
   */
  sendNotification: async (title: string, options?: NotificationOptions) => {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        if ("serviceWorker" in navigator) {
          const registration = await navigator.serviceWorker.getRegistration();
          registration?.showNotification(title, {
            icon: "/icons/icon-192x192.png",
            badge: "/icons/icon-192x192.png",
            ...options,
          });
        }
      } else if (Notification.permission !== "denied") {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          if ("serviceWorker" in navigator) {
            const registration =
              await navigator.serviceWorker.getRegistration();
            registration?.showNotification(title, {
              icon: "/icons/icon-192x192.png",
              badge: "/icons/icon-192x192.png",
              ...options,
            });
          }
        }
      }
    }
  },

  /**
   * Clear all caches (useful for debugging)
   */
  clearCache: async () => {
    if ("caches" in window) {
      const cacheNames = await caches.keys();
      await Promise.all(cacheNames.map((name) => caches.delete(name)));
      console.log("All caches cleared");
    }
  },

  /**
   * Get cache storage estimate
   */
  getCacheInfo: async () => {
    if ("storage" in navigator && "estimate" in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      return {
        usage: estimate.usage || 0,
        quota: estimate.quota || 0,
        percentage: ((estimate.usage || 0) / (estimate.quota || 1)) * 100,
      };
    }
    return null;
  },

  /**
   * Check if app is online
   */
  isOnline: (): boolean => {
    return navigator.onLine;
  },

  /**
   * Listen for online/offline changes
   */
  onOnlineStatusChange: (callback: (isOnline: boolean) => void) => {
    window.addEventListener("online", () => callback(true));
    window.addEventListener("offline", () => callback(false));
  },
};

export default PWA;
