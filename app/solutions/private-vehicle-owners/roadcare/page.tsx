import type { Metadata } from "next";
import Image from "next/image";
import { FinalCta } from "@/components/sections/final-cta";
import { HowItWorks } from "@/components/sections/how-it-works";
import { BookDemoButton, type PlanOption } from "@/components/book-demo-button";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  title: "Roadcare — Vehicle Legal Assistance for Private Owners | LOTS247",
  description:
    "LOTS247 Roadcare is a vehicle legal assistance plan for private vehicle owners — 24×7 on-call resolution, challan-as-a-service, dashboard access, and WhatsApp incident updates, with plans from ₹498 a year per vehicle.",
};

const features = [
  {
    title: "Coverage for 1 Vehicle",
    desc: "Each LOTS247 Roadcare subscription covers one vehicle, built around the needs of individual private vehicle owners.",
    icon: "truck",
  },
  {
    title: "24×7 On-Call Resolution",
    desc: "Reach legal support any time of day for roadside incidents, police checking, or disputes requiring immediate guidance.",
    icon: "phone",
  },
  {
    title: "Challan-as-a-Service",
    desc: "A single service covering online, Lok Adalat, and court challan resolution — handled through LOTS247.",
    icon: "doc",
  },
  {
    title: "Online Challan Resolution",
    desc: "Resolve eligible online challans at a service fee of ₹200 per challan.",
    icon: "globe",
  },
  {
    title: "Express Challan Resolution",
    desc: "For time-sensitive matters, express challan resolution is available at ₹3,000.",
    icon: "scale",
  },
  {
    title: "Court Challan Resolution",
    desc: "Get support for court challan-related resolution at ₹2,000, subject to eligibility.",
    icon: "gavel",
  },
  {
    title: "On-Site Legal Resolution",
    desc: "When physical legal assistance is needed, on-site resolution is available on a pay-per-use basis.",
    icon: "pin",
  },
  {
    title: "Dashboard Access",
    desc: "Track your vehicle, incidents, and service requests through the LOTS247 subscriber dashboard.",
    icon: "dash",
  },
  {
    title: "Incident Updates via WhatsApp",
    desc: "Receive timely updates on incidents and service progress directly on WhatsApp.",
    icon: "chat",
  },
];

const iconPaths: Record<string, string> = {
  truck:
    "M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 18a2 2 0 100-4 2 2 0 000 4zM18 18a2 2 0 100-4 2 2 0 000 4z",
  phone:
    "M4 5c0-.6.4-1 1-1h2.3c.4 0 .8.3.9.7l1 3.1c.1.4 0 .8-.3 1L7.6 10a12 12 0 006.4 6.4l1.2-1.3c.3-.3.7-.4 1-.3l3.1 1c.4.2.7.6.7 1V19c0 .6-.4 1-1 1A16 16 0 014 5z",
  pin: "M12 21s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M9 13h8M9 17h8",
  globe:
    "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3a13 13 0 010 18M12 3a13 13 0 000 18",
  scale:
    "M12 4v16M6 20h12M4 10l3-6 3 6M14 10l3-6 3 6M4 10a3 3 0 006 0M14 10a3 3 0 006 0",
  gavel:
    "M14 4l6 6-3 3-6-6zM11 7L4 14l3 3 7-7M14 20h7",
  cert: "M12 3l3 2 3-.5 1 3 2 2-2 2-1 3-3-.5-3 2-3-2-3 .5-1-3-2-2 2-2 1-3 3 .5zM9 12l2 2 4-4",
  dash: "M4 4h7v7H4zM13 4h7v4h-7zM13 10h7v10h-7zM4 13h7v7H4z",
  chat: "M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2h-7l-5 4v-4H6a2 2 0 01-2-2z",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  user: "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  headset:
    "M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 012-2h1v6H6a2 2 0 01-2-2zM20 14a2 2 0 00-2-2h-1v6h1a2 2 0 002-2zM17 18c0 1.7-2 3-5 3",
  rupee: "M7 4h10M7 9h10M7 4c5 0 6 2.5 6 5s-2 5-6 5l7 6",
};

const problems = [
  {
    title: "Unexpected Roadside Situations",
    desc: "Police checks and roadside disputes need quick legal guidance.",
  },
  {
    title: "Hard-to-Track Challans",
    desc: "Challans are often found late, with no clear way to resolve them.",
  },
  {
    title: "Scattered Resolution Options",
    desc: "Online, Lok Adalat and court routes are hard to navigate alone.",
  },
  {
    title: "No Single Place to Track Services",
    desc: "Updates get lost across calls, messages and emails.",
  },
];

const benefits = [
  {
    title: "Built for Private Vehicle Owners",
    desc: "A plan designed around individual drivers — one vehicle, one subscription, straightforward coverage.",
  },
  {
    title: "Always-On Legal Support",
    desc: "24×7 on-call resolution gives you quick access to guidance whenever something comes up on the road.",
  },
  {
    title: "Simple Challan Management",
    desc: "Online, Lok Adalat, and court challan resolution are handled through a single Challan-as-a-Service offering.",
  },
  {
    title: "Transparent Pricing",
    desc: "Three plans from ₹498 a year, with additional services available at member rates when you need them.",
  },
  {
    title: "Stay Informed on WhatsApp",
    desc: "Incident updates come to you directly on WhatsApp, with the dashboard available whenever you want a deeper view.",
  },
  {
    title: "Backed by LOTS247",
    desc: "Powered by the same LOTS247 platform that supports fleets, insurers, and OEMs — now tuned for individual owners.",
  },
];

const retailPlans = [
  {
    name: "Roadcare",
    desc: "For the owner who wants a lawyer on call and challans handled before they turn into court cases.",
    price: "₹498",
    price3: null,
    popular: false,
  },
  {
    name: "Roadcare Plus",
    desc: "For the owner who wants a lawyer at the spot, not only on the phone, when something goes wrong on the road.",
    price: "₹1,498",
    price3: "₹2,998",
    popular: true,
  },
  {
    name: "Roadcare Max",
    desc: "For the owner who wants the incident handled end to end, with an FIR filing service included.",
    price: "₹2,498",
    price3: "₹4,980",
    popular: false,
  },
];

const planOptions: PlanOption[] = retailPlans.map((p) => ({
  name: p.name,
  prices: [
    { term: "1 year", price: p.price },
    ...(p.price3 ? [{ term: "3 years", price: p.price3 }] : []),
  ],
}));

type PlanRow = { label: string; values: [string, string, string]; subs?: [string?, string?, string?] };

const planComparison: { group: string; rows: PlanRow[] }[] = [
  {
    group: "Legal Assistance",
    rows: [
      {
        label: "On-Call Support",
        values: ["Unlimited", "Unlimited", "Unlimited"],
      },
      {
        label: "On-the-Spot Lawyer Consultation",
        values: ["Member rate", "1 visit a year", "2 visits a year"],
      },
      {
        label: "On-the-Spot Legal Works",
        values: ["Member rate card", "Member rate card", "1 FIR filing service a year included"],
        subs: [undefined, undefined, "Fixed scope; other work at member rates"],
      },
    ],
  },
  {
    group: "Traffic Challan Assistance",
    rows: [
      { label: "View Challans", values: ["Unlimited", "Unlimited", "Unlimited"] },
      {
        label: "Real-Time Challan Alerts",
        values: ["Included", "Included", "Included"],
      },
      {
        label: "Resolve Online Challans",
        values: ["2 a year", "4 a year", "6 a year"],
      },
      {
        label: "Resolve Court / Lok Adalat Challans",
        values: ["—", "1 a year", "2 a year"],
      },
    ],
  },
  {
    group: "PUC & Insurance Notification",
    rows: [
      { label: "PUC Renewal Notification", values: ["Included", "Included", "Included"] },
      { label: "Insurance Renewal Notification", values: ["Included", "Included", "Included"] },
    ],
  },
  {
    group: "Document & RTO Assistance",
    rows: [
      {
        label: "RTO Assistance",
        values: ["Guidance and arrangement", "Priority arrangement", "Priority arrangement, doorstep paperwork"],
      },
    ],
  },
  {
    group: "Plan Terms",
    rows: [
      { label: "Term Options", values: ["1 year", "1 year or 3 years", "1 year or 3 years"] },
      {
        label: "Waiting Period for On-the-Spot",
        values: ["7 days", "7 days", "7 days; 30 days for FIR service"],
      },
    ],
  },
];

const faqs = [
  {
    q: "What is LOTS247 Roadcare?",
    a: "LOTS247 Roadcare is a roadside legal assistance subscription for private car and two-wheeler owners. It brings together 24×7 on-call legal support, challan assistance, PUC and insurance renewal notifications, and RTO assistance. It is available in three plans: Roadcare, Roadcare Plus and Roadcare Max.",
  },
  {
    q: "What is the price of LOTS247 Roadcare?",
    a: "Roadcare is ₹498 for 1 year. Roadcare Plus is ₹1,498 for 1 year or ₹2,998 for 3 years. Roadcare Max is ₹2,498 for 1 year or ₹4,980 for 3 years. Prices are per vehicle and inclusive of GST.",
  },
  {
    q: "What is the difference between the three plans?",
    a: "Roadcare is for owners who want a lawyer on call and online challans handled. Roadcare Plus adds 1 on-the-spot lawyer visit and 1 court or Lok Adalat challan resolution a year. Roadcare Max includes 2 on-the-spot visits, 2 court or Lok Adalat challan resolutions and 1 FIR filing service a year.",
  },
  {
    q: "Which vehicles are covered?",
    a: "Each subscription covers one private car or two-wheeler registered in India.",
  },
  {
    q: "Does LOTS247 Roadcare provide 24×7 legal assistance?",
    a: "Yes. All three plans include unlimited on-call support, 24×7.",
  },
  {
    q: "Is on-the-spot legal assistance included?",
    a: "In Roadcare, it is available at the member rate. Roadcare Plus includes 1 visit a year. Roadcare Max includes 2 visits a year.",
  },
  {
    q: "Is FIR filing included?",
    a: "Roadcare Max includes 1 FIR filing service a year, with a fixed scope. Other on-the-spot legal work is charged at member rates. In Roadcare and Roadcare Plus, on-the-spot legal work is charged as per the member rate card.",
  },
  {
    q: "How many challan resolutions are included?",
    a: "Roadcare includes 2 online challans a year. Roadcare Plus includes 4 online and 1 court or Lok Adalat challan a year. Roadcare Max includes 6 online and 2 court or Lok Adalat challans a year.",
  },
  {
    q: "Do I have to pay the challan amount separately?",
    a: "Yes. Challan penalties, court fees and government charges are payable by the member.",
  },
  {
    q: "Can I view my challans and get alerts?",
    a: "Yes. All plans include unlimited challan viewing and real-time challan alerts.",
  },
  {
    q: "Are PUC and insurance renewal notifications included?",
    a: "Yes. All three plans include both.",
  },
  {
    q: "Does LOTS247 Roadcare provide RTO assistance?",
    a: "Yes. Roadcare includes guidance and arrangement, Roadcare Plus includes priority arrangement, and Roadcare Max includes priority arrangement with doorstep paperwork. Government charges are payable by the member.",
  },
  {
    q: "Is there a waiting period?",
    a: "Helpline and challan services are available from day one. On-the-spot services open after 7 days. The FIR filing service in Roadcare Max opens after 30 days.",
  },
  {
    q: "Do unused services carry forward?",
    a: "No. Included services reset at the start of each plan year and do not carry forward.",
  },
  {
    q: "Does LOTS247 Roadcare include dashboard access and WhatsApp updates?",
    a: "Yes. You can track your vehicle, incidents and service requests on the subscriber dashboard, and receive incident updates on WhatsApp.",
  },
  {
    q: "Who should subscribe to LOTS247 Roadcare?",
    a: "Private car and two-wheeler owners, including daily commuters, families and frequent travellers, who want legal assistance and challan support.",
  },
];

const heroBadges = [
  { label: "24×7 On-Call", icon: "phone", className: "left-[16%] top-[30%]" },
  { label: "Challan-as-a-Service", icon: "doc", className: "left-[38%] top-[16%]" },
  { label: "Dashboard Access", icon: "dash", className: "left-[60%] top-[12%]" },
  { label: "WhatsApp Updates", icon: "chat", className: "left-[82%] top-[18%]" },
];

const networkStats = [
  { value: "80,000+", label: "Lawyers" },
  { value: "98%", label: "PIN Codes Covered" },
  { value: "24×7", label: "Support" },
];

const benefitIcons = ["user", "phone", "doc", "rupee", "chat", "shield"];

function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function Check({ filled = false, large = false }: { filled?: boolean; large?: boolean }) {
  return (
    <span
      className={`grid flex-shrink-0 place-items-center rounded-full ${
        large ? "h-6 w-6" : "mt-0.5 h-5 w-5"
      } ${filled ? "bg-accent text-white" : "bg-accent/15 text-accent"}`}
    >
      <svg
        viewBox="0 0 20 20"
        fill="none"
        className={large ? "h-3.5 w-3.5" : "h-3 w-3"}
        aria-hidden="true"
      >
        <path
          d="M4 10l4 4 8-8"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <path
        d="M4 10h12m0 0l-4-4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Heading({
  title,
  sub,
  dark = false,
}: {
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2
 className={`h2 ${
 dark ? "text-white": "text-ink-900"
 }`}
 >
        {title}
      </h2>
      {sub ? (
        <p className={`mt-3 text-[15px] ${dark ? "text-white/70" : "text-ink-700"}`}>
          {sub}
        </p>
      ) : null}
    </div>
  );
}

export default function CarePage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#DCEBFA_0%,#EEF5FC_60%,#FFFFFF_100%)] pt-10 pb-16 md:pt-12 lg:flex lg:min-h-[520px] lg:items-center lg:py-16">
        <div className="absolute inset-y-0 right-0 hidden w-[56%] lg:block">
          <div
            className="absolute inset-0"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.6) 25%, #000 45%), linear-gradient(0deg, transparent 0%, #000 18%)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.6) 25%, #000 45%), linear-gradient(0deg, transparent 0%, #000 18%)",
              WebkitMaskComposite: "source-in",
            }}
          >
            <Image
              src="/care-hero-sedan-v2.png"
              alt="White sedan driving on a city highway"
              fill
              priority
              sizes="56vw"
              className="object-cover object-[80%_100%]"
            />
          </div>
          {heroBadges.map((b) => (
            <div
              key={b.label}
              className={`absolute flex -translate-x-1/2 flex-col items-center gap-1.5 ${b.className}`}
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-accent shadow-[0_10px_24px_-8px_rgba(15,23,42,0.3)]">
                <Icon name={b.icon} />
              </span>
              <span className="whitespace-nowrap rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-bold text-ink-900 shadow-sm backdrop-blur">
                {b.label}
              </span>
            </div>
          ))}
        </div>

        <div className="container-x relative lg:w-full">
          <div className="max-w-xl">
            <Image
              src="/logo-roadcare.png"
              alt="LOTS247 Roadcare"
              width={1600}
              height={461}
              className="-ml-1.5 h-14 w-auto object-contain md:h-16"
              priority
            />
            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.02em] text-ink-900 md:text-5xl lg:whitespace-nowrap lg:text-[56px]">
              LOTS247 <span className="text-accent">Roadcare</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[16px] leading-relaxed text-ink-900">
              24×7 on-call legal help, challan resolution, dashboard access and
              WhatsApp updates for your car or two-wheeler.
            </p>
            <div className="mt-8">
              <BookDemoButton variant="register" plans={planOptions} className="btn-primary min-w-[240px] rounded-full px-12 shadow-[0_8px_20px_-6px_rgba(44,183,125,0.55)]">
                Get Subscription
                <Arrow />
              </BookDemoButton>
            </div>
          </div>

          <div className="relative mt-12 aspect-[2/1] overflow-hidden rounded-3xl shadow-[0_24px_50px_-20px_rgba(15,23,42,0.35)] lg:hidden">
            <Image
              src="/care-hero-sedan-v2.png"
              alt="White sedan driving on a city highway"
              fill
              sizes="100vw"
              className="object-cover object-[70%_100%]"
            />
          </div>
        </div>
      </section>

      {/* Network stats */}
      <section className="pt-16 pb-4 md:pt-20">
        <div className="container-x">
          <h2 className="h2 text-center text-ink-900">
            LOTS247 ka trusted legal support network
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-y-10 sm:grid-cols-3">
            {networkStats.map((stat, i) => (
              <div
                key={stat.label}
                className={`px-6 text-center lg:px-10 ${
                  i === 0
                    ? "order-last col-span-2 sm:order-none sm:col-span-1"
                    : i === 1
                      ? "sm:border-l sm:border-ink-300/70"
                      : "border-l border-ink-300/70"
                }`}
              >
                <div className="text-4xl font-bold tracking-[-0.02em] text-accent md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.2em] text-ink-700 md:text-[13px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why owners need it — banner */}
      <section className="py-16">
        <div className="container-x">
          <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-[#0F172A] p-8 md:p-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.01em] text-white md:text-[34px]">
                Why private vehicle owners need LOTS247 Roadcare
              </h2>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {problems.map((p) => (
                  <li key={p.title}>
                    <div className="flex items-start gap-2.5 text-[15px] font-semibold text-white">
                      <Check filled />
                      {p.title}
                    </div>
                    <p className="mt-1.5 pl-[30px] text-sm leading-snug text-white/70">
                      {p.desc}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <BookDemoButton variant="register" plans={planOptions} className="btn-primary rounded-full px-7">
                  Get Subscription
                  <Arrow />
                </BookDemoButton>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_24px_50px_-20px_rgba(0,0,0,0.6)] lg:aspect-[5/4] lg:-rotate-1">
              <Image
                src="/care-roadside-breakdown-v2.png"
                alt="Driver checking his phone beside a broken-down car on a highway at sunset"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[60%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      <HowItWorks ctaLabel="Register Now" ctaVariant="register" plans={planOptions} />

      {/* Features */}
      <section className="bg-[#EDF1F7] py-20 md:py-24">
        <div className="container-x">
          <Heading title="Everything you need for vehicle legal assistance" />
          <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex gap-4 rounded-2xl border border-ink-300/50 bg-white p-6 shadow-card transition-shadow hover:shadow-[0_12px_30px_-12px_rgba(15,23,42,0.18)]"
              >
                <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <Icon name={f.icon} />
                </span>
                <div>
                  <div className="text-[17px] font-bold text-ink-900">{f.title}</div>
                  <p className="mt-1.5 text-sm leading-snug text-ink-700">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retail plans */}
      <section id="plans" className="scroll-mt-24 bg-[#EDF1F7] py-20 md:py-24">
        <div className="container-x">
          <Heading
            title="Choose your Roadcare plan"
            sub="Roadside legal assistance for your car or two-wheeler — three plans, one network of 80,000 lawyers across 98% of PIN codes."
          />

          <div className="mx-auto mt-14 grid max-w-6xl gap-6 md:grid-cols-3">
            {retailPlans.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-6 md:p-7 ${
                  p.popular ? "border-secondary/60" : "border-ink-300/60"
                }`}
              >
                {p.popular ? (
                  <span className="absolute -top-4 left-6 rounded-full bg-secondary px-5 py-2 text-[14px] font-bold text-white md:left-7">
                    Most Chosen
                  </span>
                ) : null}
                <div className="pt-2 text-lg font-bold text-ink-900">{p.name}</div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold tracking-[-0.02em] text-ink-900">
                    {p.price}
                  </span>
                  <span className="text-base font-bold text-ink-700">/ year</span>
                </div>
                <p className="mt-2 h-6 text-[14px] font-semibold text-accent-dark">
                  {p.price3 ? `${p.price3} for 3 years` : ""}
                </p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-700">{p.desc}</p>
                <BookDemoButton
                  variant="register"
                  product={p.name}
                  plans={planOptions}
                  defaultPlan={p.name}
                  className={`mt-6 w-full ${
                    p.popular
                      ? "btn bg-secondary text-white hover:bg-secondary-dark"
                      : "btn-primary"
                  }`}
                >
                  Get {p.name}
                  <Arrow />
                </BookDemoButton>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 max-w-6xl overflow-x-auto rounded-2xl border border-ink-300/60 bg-white">
            <table className="w-full min-w-[760px] text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[14px] font-bold text-white">
                  <th className="px-6 py-4">What is included</th>
                  {retailPlans.map((p) => (
                    <th key={p.name} className="w-[20%] px-4 py-4 text-center">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {planComparison.map((g) => (
                <tbody key={g.group}>
                  <tr className="bg-accent-soft">
                    <td
                      colSpan={4}
                      className="px-6 py-2.5 text-[12px] font-bold uppercase tracking-wider text-accent-dark"
                    >
                      {g.group}
                    </td>
                  </tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-t border-ink-300/50">
                      <td className="px-6 py-4 align-top">
                        <div className="text-[14px] font-semibold text-ink-900 md:whitespace-nowrap">{r.label}</div>
                      </td>
                      {r.values.map((v, i) => (
                        <td
                          key={i}
                          className={`px-4 py-4 text-center align-top text-[14px] font-medium text-ink-900 ${
                            retailPlans[i].popular ? "bg-secondary-soft/40" : ""
                          }`}
                        >
                          {v}
                          {r.subs?.[i] ? (
                            <div className="mt-1 text-[12px] leading-snug text-ink-700">
                              {r.subs[i]}
                            </div>
                          ) : null}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <p className="mx-auto mt-5 max-w-6xl text-[13px] leading-relaxed text-ink-700">
            Prices are per vehicle, inclusive of GST, for private cars and two-wheelers
            registered in India. Challan penalties, court fees and government charges are
            payable by the member. Included services reset at the start of each plan year and
            do not carry forward. Helpline and challan services are available from day one;
            on-the-spot services open after the waiting period.
          </p>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-[#0F172A] py-20 md:py-24">
        <div className="container-x">
          <Heading title="Why choose LOTS247 Roadcare?" dark />
          <div className="mx-auto mt-12 grid max-w-6xl gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                className={`flex flex-col items-center px-6 text-center ${
                  i % 3 !== 0 ? "lg:border-l lg:border-white/15" : ""
                }`}
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon name={benefitIcons[i]} className="h-7 w-7" />
                </span>
                <div className="mt-4 text-[18px] font-semibold text-white">{b.title}</div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} />

      <FinalCta />
    </main>
  );
}
