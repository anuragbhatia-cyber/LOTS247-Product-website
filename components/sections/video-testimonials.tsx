"use client";

import { useEffect, useRef, useState } from "react";

// YouTube video IDs (Shorts work best — cards are 9:16).
// TODO: replace with the real customer testimonial video IDs.
const videos = [
  { id: "1rBzlCXDSeM", title: "Customer testimonial 1" },
  { id: "1rBzlCXDSeM", title: "Customer testimonial 2" },
  { id: "1rBzlCXDSeM", title: "Customer testimonial 3" },
  { id: "1rBzlCXDSeM", title: "Customer testimonial 4" },
  { id: "1rBzlCXDSeM", title: "Customer testimonial 5" },
  { id: "1rBzlCXDSeM", title: "Customer testimonial 6" },
];

export function VideoTestimonials() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<number | null>(null);

  const scrollByCard = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.9;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (dir === 1 && el.scrollLeft >= maxScroll - 4) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (dir === -1 && el.scrollLeft <= 4) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * dir, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (playing === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlaying(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [playing]);

  const active = playing === null ? null : videos[playing];

  return (
    <section className="bg-surface-alt py-12 md:py-16">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center xl:max-w-none">
          <h2 className="h2 mt-4 text-ink-900 xl:whitespace-nowrap">
            Watch Real Customers Share Their Experience
          </h2>
          <p className="lead mx-auto mt-5 max-w-3xl text-ink-700 xl:max-w-none xl:whitespace-nowrap">
            See how LOTS247 has helped vehicle owners and fleets resolve challans and legal issues on the road
          </p>
        </div>
        <div className="relative mt-10 md:px-8">
          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {videos.map((v, i) => (
              <div
                key={i}
                data-card
                className="relative aspect-[9/16] w-[70%] shrink-0 snap-start overflow-hidden rounded-2xl bg-ink-900 shadow-card sm:w-[calc(50%-12px)] md:w-[calc(33.333%-16px)] lg:w-[calc(20%-19.2px)]"
              >
                <button
                  type="button"
                  onClick={() => setPlaying(i)}
                  aria-label={`Play ${v.title}`}
                  className="group absolute inset-0 h-full w-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 shadow-lg transition-transform group-hover:scale-110">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-7 w-7 text-accent">
                      <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" fill="currentColor" />
                    </svg>
                  </span>
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous"
            className="absolute -left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-card transition-colors hover:text-accent md:grid"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next"
            className="absolute -right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-card transition-colors hover:text-accent md:grid"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setPlaying(null)}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink-900/70 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] h-[min(88vh,calc((100vw-32px)*16/9))] overflow-hidden rounded-2xl bg-black shadow-2xl"
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0&playsinline=1`}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
          <button
            type="button"
            onClick={() => setPlaying(null)}
            aria-label="Close video"
            autoFocus
            className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25 md:right-8 md:top-8"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-5 w-5">
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      ) : null}
    </section>
  );
}
