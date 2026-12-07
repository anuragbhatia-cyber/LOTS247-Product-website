"use client";

import { useEffect, useState } from "react";

/** "No internet" message, shared by the /offline page and the live overlay. */
export function OfflineScreen({ as: Heading = "h1" }: { as?: "h1" | "h2" }) {
  const [checking, setChecking] = useState(false);

  const retry = () => {
    setChecking(true);
    // Reload only once the connection is back; otherwise the browser shows its own error.
    if (navigator.onLine) window.location.reload();
    else setTimeout(() => setChecking(false), 1200);
  };

  return (
    <div className="mx-auto max-w-xl text-center">
      <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary-soft text-secondary">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-9 w-9"
        >
          <path d="M2 8.8a15 15 0 0 1 4.2-2.6M9.6 5.2A15 15 0 0 1 22 8.8M5 12.6a10 10 0 0 1 3.4-2M14 10.2a10 10 0 0 1 5 2.4M8.5 16.4a5 5 0 0 1 7 0M12 20h.01M3 3l18 18" />
        </svg>
      </span>
      <Heading className="mt-6 text-3xl font-bold tracking-[-0.01em] text-ink-900 md:text-4xl">
        You&apos;re offline
      </Heading>
      <p className="mt-4 text-lg leading-relaxed text-ink-700">
        We can&apos;t reach the internet right now. Check your Wi-Fi or mobile data,
        then try again.
      </p>
      <button
        type="button"
        onClick={retry}
        disabled={checking}
        className="btn-primary mt-8 min-w-[180px] disabled:opacity-70"
      >
        {checking ? "Checking…" : "Try again"}
      </button>
    </div>
  );
}

/** Covers the page with the offline screen while the browser reports no connection. */
export function OfflineWatcher() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);

    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-live="assertive"
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-y-auto bg-surface-soft/95 p-6 backdrop-blur-sm"
    >
      <OfflineScreen as="h2" />
    </div>
  );
}
