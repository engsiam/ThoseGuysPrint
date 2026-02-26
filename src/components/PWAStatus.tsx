import { Button } from "@/components/ui/button";
import { useOnline, usePWAInstall } from "@/hooks";
import { Download, Wifi, WifiOff } from "lucide-react";

/**
 * PWA Status Component
 * Displays installation prompt and online/offline status
 * Can be added to Navbar or footer for easy access
 */
export const PWAStatus = () => {
  const { isInstallable, isInstalled, promptInstall } = usePWAInstall();
  const isOnline = useOnline();

  return (
    <div className="flex items-center gap-2">
      {/* Online Status Indicator */}
      <div className="flex items-center gap-1">
        {isOnline ? (
          <Wifi className="h-4 w-4 text-green-600" />
        ) : (
          <div className="flex items-center gap-1 text-orange-600">
            <WifiOff className="h-4 w-4" />
            <span className="text-xs">Offline</span>
          </div>
        )}
      </div>

      {/* Install Button */}
      {isInstallable && !isInstalled && (
        <Button
          variant="outline"
          size="sm"
          onClick={promptInstall}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Install App
        </Button>
      )}

      {/* App Installed Badge */}
      {isInstalled && (
        <div className="text-xs text-gray-600 flex items-center gap-1">
          <div className="h-2 w-2 bg-green-600 rounded-full" />
          App Installed
        </div>
      )}
    </div>
  );
};

/**
 * PWA Information Component
 * Displays PWA information and debugging tools
 * Useful for development and user support
 */
export const PWAInfo = () => {
  const { isInstalled } = usePWAInstall();
  const isOnline = useOnline();

  const handleClearCache = async () => {
    if (confirm("Clear all cached data? This cannot be undone.")) {
      if ("caches" in window) {
        const cacheNames = await caches.keys();
        await Promise.all(cacheNames.map((name) => caches.delete(name)));
        alert("Cache cleared successfully");
        window.location.reload();
      }
    }
  };

  const handleCheckUpdates = async () => {
    if ("serviceWorker" in navigator) {
      try {
        const registration = await navigator.serviceWorker.getRegistration();
        await registration?.update();
        alert("Checked for updates");
      } catch (error) {
        console.error("Update check failed:", error);
        alert("Failed to check for updates");
      }
    }
  };

  const handleCacheInfo = async () => {
    if ("storage" in navigator && "estimate" in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      const usage = estimate.usage || 0;
      const quota = estimate.quota || 1;
      const percentage = (usage / quota) * 100;
      alert(
        `Cache Usage: ${(usage / 1024 / 1024).toFixed(2)}MB / ${(quota / 1024 / 1024).toFixed(2)}MB (${percentage.toFixed(2)}%)`,
      );
    }
  };

  return (
    <div className="space-y-4 rounded-lg border p-4 bg-slate-50">
      <div className="space-y-2">
        <h3 className="font-semibold text-sm">PWA Status</h3>
        <div className="text-xs space-y-1">
          <div className="flex justify-between">
            <span>Installation:</span>
            <span className="font-medium">
              {isInstalled ? "✓ Installed" : "Not Installed"}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Connection:</span>
            <span className="font-medium">
              {isOnline ? "✓ Online" : "✗ Offline (using cached data)"}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Service Worker:</span>
            <span className="font-medium">
              {"serviceWorker" in navigator ? "✓ Supported" : "✗ Not Supported"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2 pt-2 border-t">
        <p className="text-xs font-semibold">Developer Tools</p>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCheckUpdates}
            className="text-xs"
          >
            Check Updates
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCacheInfo}
            className="text-xs"
          >
            Cache Info
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearCache}
            className="text-xs text-destructive hover:text-destructive"
          >
            Clear Cache
          </Button>
        </div>
      </div>

      <div className="text-xs text-gray-600 pt-2 border-t">
        <p className="font-semibold mb-1">Tips:</p>
        <ul className="list-disc list-inside space-y-0.5">
          <li>Open DevTools → Application to view caches and service worker</li>
          <li>Use "Offline" mode to test offline functionality</li>
          <li>Clear cache if experiencing stale content</li>
        </ul>
      </div>
    </div>
  );
};

export default PWAStatus;
