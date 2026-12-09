import type { Metadata } from "next";
import Image from "next/image";
import { BookDemoButton, type PlanOption } from "@/components/book-demo-button";
import { Faq } from "@/components/sections/faq";
import { HowItWorks } from "@/components/sections/how-it-works";

export const metadata: Metadata = {
  title: "Road Sahayak — Legal Assistance for Commercial Vehicles | LOTS247",
  description:
    "LOTS247 Road Sahayak is an annual legal assistance plan for commercial vehicle owners — 24×7 on-call legal support, on-the-spot lawyer visits, challan resolution, court and Lok Adalat help, and PUC, insurance and permit reminders. Plans from ₹1,998 a year.",
};

const iconPaths: Record<string, string> = {
  phone:
    "M4 5c0-.6.4-1 1-1h2.3c.4 0 .8.3.9.7l1 3.1c.1.4 0 .8-.3 1L7.6 10a12 12 0 006.4 6.4l1.2-1.3c.3-.3.7-.4 1-.3l3.1 1c.4.2.7.6.7 1V19c0 .6-.4 1-1 1A16 16 0 014 5z",
  doc: "M7 3h7l5 5v13H7zM14 3v5h5M9 13h8M9 17h8",
  scale:
    "M12 4v16M6 20h12M4 10l3-6 3 6M14 10l3-6 3 6M4 10a3 3 0 006 0M14 10a3 3 0 006 0",
  gavel: "M14 4l6 6-3 3-6-6zM11 7L4 14l3 3 7-7M14 20h7",
  shield: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zM9 12l2 2 4-4",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
  pin: "M12 21s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12zM12 11a2 2 0 100-4 2 2 0 000 4z",
  bell: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
  headset:
    "M4 14v-2a8 8 0 0116 0v2M4 14a2 2 0 012-2h1v6H6a2 2 0 01-2-2zM20 14a2 2 0 00-2-2h-1v6h1a2 2 0 002-2zM17 18c0 1.7-2 3-5 3",
  truck:
    "M3 7h11v8H3zM14 10h4l3 3v2h-7zM6 18a2 2 0 100-4 2 2 0 000 4zM18 18a2 2 0 100-4 2 2 0 000 4z",
  route:
    "M6 19a2 2 0 100-4 2 2 0 000 4zM18 9a2 2 0 100-4 2 2 0 000 4zM8 17h7a3 3 0 000-6H9a3 3 0 010-6h7",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8 14h3",
  chat: "M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2h-7l-5 4v-4H6a2 2 0 01-2-2z",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
};

const heroBadges = [
  { label: "Legal Support", icon: "scale", className: "left-[22%] top-[14%]" },
  { label: "Challan Assistance", icon: "doc", className: "left-[50%] top-[8%]" },
  { label: "Compliance Alerts", icon: "shield", className: "left-[78%] top-[8%]" },
];

const networkStats = [
  { value: "80,000+", label: "Lawyers" },
  { value: "98%", label: "PIN Codes Covered" },
  { value: "24×7", label: "Legal Support" },
];

const bannerPoints = [
  "24×7 Legal Support",
  "On-the-Spot Lawyer Support",
  "Online Challan Resolution",
  "Court & Lok Adalat Assistance",
  "PUC and Insurance Reminders",
  "RTO & Permit Assistance",
];

const features = [
  {
    title: "24×7 On-Call Legal Support",
    desc: "Call our legal helpline any time of day for challans, police checks or roadside disputes.",
    icon: "headset",
  },
  {
    title: "On-the-Spot Legal Representation",
    desc: "When a matter needs someone physically present, a LOTS247 lawyer reaches your location.",
    icon: "gavel",
  },
  {
    title: "Challan management",
    desc: "Track and resolve your vehicle's challans through LOTS247, from online to court.",
    icon: "doc",
  },
  {
    title: "Real-Time Challan Alerts",
    desc: "Get notified as soon as a new challan is issued against your vehicle.",
    icon: "bell",
  },
  {
    title: "Court & Lok Adalat Assistance",
    desc: "Get support for challans that need to be settled in court or at Lok Adalat.",
    icon: "scale",
  },
  {
    title: "PUC Renewal Reminders",
    desc: "Timely reminders so your PUC certificate never lapses on the road.",
    icon: "clock",
  },
  {
    title: "Insurance Renewal Reminders",
    desc: "Stay ahead of your vehicle insurance renewal date with automatic reminders.",
    icon: "shield",
  },
  {
    title: "RTO & Permit Assistance",
    desc: "Help with permits, fitness certificates and other RTO paperwork for your vehicle.",
    icon: "truck",
  },
  {
    title: "Helpline & App Access",
    desc: "Reach support and check your service status through the helpline or the LOTS247 app.",
    icon: "phone",
  },
];

const plans = [
  {
    name: "Road Sahayak Driver",
    tag: "For city & regional routes",
    price: "₹1,998",
    desc: "For cab, taxi and small commercial vehicle operators who want a lawyer on call and challans handled.",
    popular: false,
  },
  {
    name: "Road Sahayak Pro",
    tag: "For intercity & interstate routes",
    price: "₹4,998",
    desc: "For owner-drivers on intercity routes who need interstate support and priority release.",
    popular: true,
  },
];

const planOptions: PlanOption[] = plans.map((p) => ({
  name: p.name,
  prices: [{ term: "1 year", price: p.price }],
}));

type PlanRow = { label: string; values: [string, string] };

const planComparison: { group: string; rows: PlanRow[] }[] = [
  {
    group: "Legal Assistance",
    rows: [
      {
        label: "On-Call Support",
        values: ["Unlimited", "Unlimited + interstate desk"],
      },
      {
        label: "On-the-Spot Lawyer Visits",
        values: ["1 visit a year", "2 visits a year"],
      },
      { label: "Highway Priority", values: ["—", "Included"] },
      { label: "Vehicle & Goods Release Priority", values: ["—", "Included"] },
    ],
  },
  {
    group: "Traffic Challan Assistance",
    rows: [
      {
        label: "Resolve Online Challans",
        values: ["2 a year", "5 a year"],
      },
      {
        label: "Resolve Court / Lok Adalat Challans",
        values: ["1 a year", "2 a year"],
      },
    ],
  },
  {
    group: "PUC & Insurance Notification",
    rows: [
      { label: "PUC and Insurance Notifications", values: ["Included", "Included"] },
    ],
  },
  {
    group: "Document, RTO & Permit Assistance",
    rows: [
      { label: "Permit, Fitness and PUC Assistance", values: ["Included", "Included"] },
      { label: "National Permit Assistance", values: ["—", "Included"] },
    ],
  },
  {
    group: "Plan Terms",
    rows: [
      { label: "Term", values: ["1 year", "1 year"] },
      { label: "Waiting Period for On-the-Spot", values: ["7 days", "7 days"] },
    ],
  },
];

const reasons = [
  {
    title: "Built for Commercial Drivers",
    desc: "Plans designed around cab, taxi and truck owners whose vehicle is their livelihood.",
    icon: "truck",
  },
  {
    title: "24×7 Legal Support",
    desc: "Legal guidance is a call away, whatever the time and wherever you are.",
    icon: "headset",
  },
  {
    title: "On-the-Spot Assistance",
    desc: "A lawyer at your location when a roadside matter needs someone in person.",
    icon: "pin",
  },
  {
    title: "Stay Informed",
    desc: "Challan alerts and PUC, insurance and permit reminders keep you ahead of problems.",
    icon: "bell",
  },
  {
    title: "Support Beyond City Limits",
    desc: "Road Sahayak Pro adds an interstate desk and national permit help for long-haul routes.",
    icon: "route",
  },
  {
    title: "Predictable Annual Membership",
    desc: "One clear yearly price, so legal costs never surprise you.",
    icon: "calendar",
  },
];

const faqs = [
  {
    q: "What is LOTS247 Road Sahayak?",
    a: "LOTS247 Road Sahayak is an annual legal assistance membership for commercial vehicle owners and drivers. It brings together 24×7 on-call legal support, on-the-spot lawyer visits, challan resolution, compliance notifications and RTO and permit assistance. It is available in two plans: Road Sahayak Driver and Road Sahayak Pro.",
  },
  {
    q: "What is the price of LOTS247 Road Sahayak?",
    a: "Road Sahayak Driver is ₹1,998 per vehicle per year. Road Sahayak Pro is ₹4,998 per vehicle per year.",
  },
  {
    q: "What is the difference between Road Sahayak Driver and Road Sahayak Pro?",
    a: "Road Sahayak Driver is for cab, taxi and small commercial vehicle operators on city and regional routes. Road Sahayak Pro is for owner-drivers on intercity and interstate routes. Pro adds an interstate desk, highway priority, vehicle and goods release priority, national permit assistance, and more visits and challan resolutions.",
  },
  {
    q: "Is legal assistance available 24×7?",
    a: "Yes. Both plans include unlimited on-call support, 24×7. Road Sahayak Pro also includes an interstate desk.",
  },
  {
    q: "How many on-the-spot lawyer visits are included?",
    a: "Road Sahayak Driver includes 1 visit a year. Road Sahayak Pro includes 2 visits a year.",
  },
  {
    q: "How many challan resolutions are included?",
    a: "Road Sahayak Driver includes 2 online and 1 court or Lok Adalat challan a year. Road Sahayak Pro includes 5 online and 2 court or Lok Adalat challans a year.",
  },
  {
    q: "Do I have to pay the challan amount separately?",
    a: "Yes. Challan penalties, court fees and government charges are payable by the member.",
  },
  {
    q: "What are highway priority and release priority?",
    a: "They are Road Sahayak Pro benefits that give priority support on highways and priority assistance for the release of your vehicle and goods.",
  },
  {
    q: "Are PUC and insurance notifications included?",
    a: "Yes. Both plans include PUC and insurance renewal notifications.",
  },
  {
    q: "Does Road Sahayak provide RTO and permit assistance?",
    a: "Yes. Both plans include permit, fitness and PUC assistance. Road Sahayak Pro also includes national permit assistance.",
  },
  {
    q: "Is there a waiting period?",
    a: "Helpline and challan services are available from day one. On-the-spot services open after a 7-day waiting period.",
  },
  {
    q: "How long is the membership valid, and do unused services carry forward?",
    a: "The membership is valid for one year from activation. Unused services do not carry forward.",
  },
  {
    q: "Is LOTS247 Road Sahayak an insurance policy?",
    a: "No. Road Sahayak is a legal assistance membership, not an insurance policy.",
  },
];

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

function Check({
  filled = false,
  large = false,
  pro = false,
}: {
  filled?: boolean;
  large?: boolean;
  pro?: boolean;
}) {
  return (
    <span
      className={`grid flex-shrink-0 place-items-center rounded-full ${
        large ? "h-6 w-6" : "mt-0.5 h-5 w-5"
      } ${
        filled
          ? pro
            ? "bg-secondary text-white"
            : "bg-accent text-white"
          : "bg-accent/15 text-accent"
      }`}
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

export default function SahayakPage() {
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
              src="/sahayak-hero-v2.png"
              alt="A taxi and an orange truck on a city highway"
              fill
              priority
              sizes="56vw"
              className="object-cover object-[65%_80%]"
            />
          </div>
          {heroBadges.map((b) => (
            <div
              key={b.label}
              className={`absolute flex -translate-x-1/2 flex-col items-center gap-1.5 ${b.className}`}
            >
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-accent">
                <Icon name={b.icon} />
              </span>
              <span className="whitespace-nowrap rounded-full bg-white/90 px-3.5 py-1.5 text-[13px] font-bold text-ink-900 backdrop-blur">
                {b.label}
              </span>
            </div>
          ))}
        </div>

        <div className="container-x relative lg:w-full">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#0F172A] text-accent md:h-14 md:w-14">
                <Icon name="scale" className="h-6 w-6 md:h-7 md:w-7" />
              </span>
              <span className="text-[15px] font-bold leading-tight text-ink-900">
                LOTS247
                <span className="block text-[14px] font-semibold text-ink-700">
                  Commercial Vehicle Legal Assistance
                </span>
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.02em] text-ink-900 md:text-5xl lg:whitespace-nowrap lg:text-[56px]">
              LOTS247 <span className="text-accent">Road Sahayak</span>
            </h1>
            <p className="mt-6 max-w-[540px] text-[16px] leading-relaxed text-ink-900">
              <span className="font-bold">Legal protection for every kilometre you drive.</span>{" "}
              On-call legal support, challan management and compliance reminders
              for the vehicle that earns your living — all under one plan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <BookDemoButton
                variant="register"
                product="Road Sahayak"
                plans={planOptions}
                className="btn-primary min-w-[240px] rounded-full px-12 shadow-[0_8px_20px_-6px_rgba(44,183,125,0.55)]"
              >
                Get Subscription
                <Arrow />
              </BookDemoButton>
              <a
                href="#plans"
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink-900 transition-colors hover:text-accent"
              >
                Explore Plans
                <Arrow />
              </a>
            </div>
          </div>

          <div className="relative mt-12 aspect-[2/1] overflow-hidden rounded-3xl shadow-[0_24px_50px_-20px_rgba(15,23,42,0.35)] lg:hidden">
            <Image
              src="/sahayak-hero-v2.png"
              alt="A taxi and an orange truck on a city highway"
              fill
              sizes="100vw"
              className="object-cover object-[65%_80%]"
            />
          </div>
        </div>
      </section>

      {/* Network stats */}
      <section className="pt-16 pb-4 md:pt-20">
        <div className="container-x">
          <h2 className="h2 text-center text-ink-900">
            India&apos;s trusted legal support network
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

      {/* Why it matters — banner */}
      <section className="py-16">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl bg-[#0F172A] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="p-8 md:px-10 md:py-10">
              <h2 className="text-2xl font-bold tracking-[-0.01em] text-white md:text-[26px]">
                Your vehicle can&apos;t afford to stop.
                <br className="hidden md:block" /> Your legal support shouldn&apos;t either.
              </h2>
              <p className="mt-5 text-[15px] font-semibold text-white">
                With LOTS247 Road Sahayak, you get:
              </p>
              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {bannerPoints.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 text-[15px] font-medium text-white"
                  >
                    <Check filled />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href="#features"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-7"
                >
                  Explore Road Sahayak Benefits
                  <Arrow />
                </a>
              </div>
            </div>
            <div className="relative -m-px aspect-[16/10] lg:aspect-auto lg:min-h-full lg:[clip-path:polygon(9%_0,100%_0,100%_100%,0_100%)]">
              <Image
                src="/sahayak-taxi-driver.png"
                alt="Taxi driver standing with arms crossed beside his cab on a city highway"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[60%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      <HowItWorks
        ctaLabel="Register Now"
        ctaVariant="register"
        product="Road Sahayak"
        plans={planOptions}
      />

      {/* Features */}
      <section id="features" className="scroll-mt-24 bg-[#EDF1F7] py-20 md:py-24">
        <div className="container-x">
          <Heading title="Complete legal & compliance assistance for your commercial vehicle" />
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

      {/* Plans + pricing */}
      <section id="plans" className="scroll-mt-24 bg-[#EDF1F7] py-20 md:py-24">
        <div className="container-x">
          <Heading
            title="Choose your Road Sahayak plan"
            sub="Annual legal assistance for the vehicle that earns your living — one network of 80,000 lawyers across 98% of PIN codes."
          />

          <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`relative flex flex-col rounded-3xl border bg-white p-6 md:p-7 ${
                  p.popular ? "border-secondary/60" : "border-accent/50"
                }`}
              >
                <span
                  className={`absolute -top-4 left-6 rounded-full px-5 py-2 text-[14px] font-bold text-white md:left-7 ${
                    p.popular ? "bg-secondary" : "bg-accent"
                  }`}
                >
                  {p.tag}
                </span>
                <div className="pt-2 text-lg font-bold text-ink-900">{p.name}</div>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold tracking-[-0.02em] text-ink-900">
                    {p.price}
                  </span>
                  <span className="text-base font-bold text-ink-700">/ year</span>
                </div>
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

          <div className="mx-auto mt-8 max-w-4xl overflow-x-auto rounded-2xl border border-ink-300/60 bg-white">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="bg-[#0F172A] text-[14px] font-bold text-white">
                  <th className="px-6 py-4">What is included</th>
                  {plans.map((p) => (
                    <th key={p.name} className="w-[24%] px-4 py-4 text-center">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {planComparison.map((g) => (
                <tbody key={g.group}>
                  <tr className="bg-accent-soft">
                    <td
                      colSpan={3}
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
                            plans[i].popular ? "bg-secondary-soft/40" : ""
                          }`}
                        >
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>

          <p className="mx-auto mt-5 max-w-4xl text-[13px] leading-relaxed text-ink-700">
            Prices are per vehicle per year. Challan penalties, court fees and government
            charges are payable by the member. Included services reset at the start of each
            plan year and do not carry forward. Helpline and challan services are available from
            day one; on-the-spot services open after the 7-day waiting period.
          </p>
        </div>
      </section>

      {/* Why choose */}
      <section className="bg-[#0F172A] py-20 md:py-24">
        <div className="container-x">
          <Heading title="Why commercial vehicle owners choose LOTS247 Road Sahayak" dark />
          <div className="mx-auto mt-12 grid max-w-6xl gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div
                key={r.title}
                className={`flex flex-col items-center px-6 text-center ${
                  i % 3 !== 0 ? "lg:border-l lg:border-white/15" : ""
                }`}
              >
                <span className="grid h-16 w-16 place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon name={r.icon} className="h-7 w-7" />
                </span>
                <div className="mt-4 text-[18px] font-semibold text-white">{r.title}</div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/70">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={faqs} />

      {/* Final CTA */}
      <section className="section bg-surface-alt">
        <div className="container-x">
          <div className="grid overflow-hidden rounded-3xl bg-brand text-white md:grid-cols-[1.6fr_1fr]">
            <div className="px-8 py-16 md:px-14 md:py-20">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Keep your vehicle moving. Keep your income{" "}
                <span className="text-accent">flowing.</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/80">
                Get reliable legal assistance for the vehicle that earns your living.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <BookDemoButton className="btn-primary inline-flex items-center gap-2">
                  Book a demo
                  <Arrow />
                </BookDemoButton>
                <a
                  href="https://dashboard.lots247.in/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/40 bg-transparent text-white hover:bg-white/10"
                >
                  Login
                </a>
              </div>
            </div>
            <div className="relative min-h-[320px] md:min-h-full">
              <Image
                src="/cta-mobility.png"
                alt="Commercial vehicle owners standing beside their taxi, tempo and truck on a highway at sunset"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
                style={{ objectPosition: "80% center" }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#0F172A_0%,rgba(15,23,42,0.85)_18%,rgba(15,23,42,0.35)_38%,rgba(15,23,42,0)_60%)] md:bg-[linear-gradient(90deg,#0F172A_0%,rgba(15,23,42,0.85)_18%,rgba(15,23,42,0.35)_38%,rgba(15,23,42,0)_60%)]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
