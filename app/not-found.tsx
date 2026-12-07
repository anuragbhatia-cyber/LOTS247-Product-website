import type { Metadata } from "next";
import Link from "next/link";
import { BookDemoButton } from "@/components/book-demo-button";

export const metadata: Metadata = {
  title: "Page not found — LOTS247",
  description: "The page you're looking for doesn't exist or has moved.",
};

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-surface-soft py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(44,183,125,0.08),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(247,151,39,0.07),transparent_50%)]"
      />
      <div className="container-x w-full">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[96px] font-bold leading-none tracking-[-0.04em] text-ink-900 md:text-[140px]">
            4<span className="text-accent">0</span>
            <span className="text-secondary">4</span>
          </p>
          <h1 className="mt-6 text-3xl font-bold tracking-[-0.01em] text-ink-900 md:text-4xl">
            This page took a wrong turn
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s
            get you back on the road.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="btn-primary">
              Back to home
            </Link>
            <BookDemoButton className="btn-ghost">Talk to our team</BookDemoButton>
          </div>
        </div>
      </div>
    </main>
  );
}
