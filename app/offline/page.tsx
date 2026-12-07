import type { Metadata } from "next";
import { OfflineScreen } from "@/components/offline-screen";

export const metadata: Metadata = {
  title: "You're offline — LOTS247",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="flex min-h-[calc(100vh-80px)] items-center bg-surface-soft py-20">
      <div className="container-x w-full">
        <OfflineScreen />
      </div>
    </main>
  );
}
