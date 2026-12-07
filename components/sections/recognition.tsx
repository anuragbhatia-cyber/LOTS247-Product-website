import Image from "next/image";
import { SectionHeader } from "@/components/ui";

const highlights = [
  {
    label: "Industry recognition",
    // factory
    icon: "M2 21h20M4 21V11l5 3v-3l5 3V5h5v16M7.5 17.5h1.5M11.5 17.5H13M16 9h1M16 13h1M16 17h1",
    tone: "bg-[#E7F0FE] text-[#2563EB]",
  },
  {
    label: "Ecosystem partnerships",
    // handshake
    icon: "M11 17l2 2a1.5 1.5 0 002-2M13 15l2.5 2.5a1.5 1.5 0 002-2L14 12M9 13l3.5-3.5a2 2 0 012.8 0L21 15M3 13l4-4 3 1 2-2M3 13l5 5 1.5-1.5M21 15l-3 3M7 9L3 5M17 9l4-4",
    tone: "bg-secondary-soft text-secondary-dark",
  },
  {
    label: "Technology integrations",
    // chip
    icon: "M7 7h10v10H7zM10 10h4v4h-4zM9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4",
    tone: "bg-accent-soft text-accent-dark",
  },
  {
    label: "Mobility collaborations",
    // group of people
    icon: "M12 11a3 3 0 100-6 3 3 0 000 6zM6 20a6 6 0 0112 0M5.5 11.5a2.5 2.5 0 110-5M18.5 11.5a2.5 2.5 0 100-5M2 18a4 4 0 013-3.9M22 18a4 4 0 00-3-3.9",
    tone: "bg-[#F1EAFE] text-[#7C3AED]",
  },
];

export function Recognition() {
  return (
    <section className="section relative isolate overflow-hidden bg-white">
      <Image
        src="/bg-cityscape-india.png"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-bottom opacity-60"
      />
      <div className="container-x">
        <SectionHeader
          title="Building the future of legal infrastructure"
          sub="Recognized by leading innovation and startup ecosystems, and partnered with organizations across mobility, insurance, and technology."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => (
            <div
              key={h.label}
              className="flex items-center gap-4 rounded-2xl border border-[#E4E4E4] bg-white/80 p-5 backdrop-blur-sm transition-all hover:-translate-y-0.5 md:p-6"
            >
              <span
                className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl ${h.tone}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-7 w-7"
                >
                  <path d={h.icon} />
                </svg>
              </span>
              <div className="text-[16px] font-bold leading-snug text-ink-900">
                {h.label.split(" ").map((word) => (
                  <span key={word} className="block">
                    {word}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
