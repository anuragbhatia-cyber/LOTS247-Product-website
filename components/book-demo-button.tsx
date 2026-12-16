"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type PlanOption = {
  name: string;
  prices: { term: string; price: string }[];
};

type Props = {
  className?: string;
  children?: React.ReactNode;
  variant?: "demo" | "register";
  product?: string;
  /** Plans the subscriber can pick from; shows plan + duration pickers with the price. */
  plans?: PlanOption[];
  /** Plan preselected when the form opens (e.g. from a plan card). */
  defaultPlan?: string;
};

const inputClass =
  "rounded-lg border border-ink-300/60 bg-white px-3.5 py-2 text-[14px] text-ink-900 placeholder:text-ink-500 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

function FieldLabel({
  children,
  optional,
}: {
  children: React.ReactNode;
  optional?: boolean;
}) {
  return (
    <span className="text-[13px] font-medium text-ink-700">
      {children}{" "}
      {optional ? (
        <span className="font-normal text-ink-500">(optional)</span>
      ) : (
        <span className="text-red-500">*</span>
      )}
    </span>
  );
}

function SelectChevron() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
    >
      <path
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlanPicker({
  plans,
  defaultPlan,
}: {
  plans: PlanOption[];
  defaultPlan?: string;
}) {
  const [planName, setPlanName] = useState(
    plans.find((p) => p.name === defaultPlan)?.name ?? plans[0].name
  );
  const plan = plans.find((p) => p.name === planName) ?? plans[0];
  const [term, setTerm] = useState(plan.prices[0].term);
  const selected = plan.prices.find((p) => p.term === term) ?? plan.prices[0];
  const selectClass = `${inputClass} w-full appearance-none pr-10`;
  // Opened from a plan card, the plan is already chosen, so only the duration is picked.
  const showPlanSelect = plans.length > 1 && !defaultPlan;

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {showPlanSelect ? (
          <label className="flex flex-col gap-1">
            <FieldLabel>Plan</FieldLabel>
            <div className="relative">
              <select
                name="plan"
                value={plan.name}
                onChange={(e) => {
                  const next = plans.find((p) => p.name === e.target.value) ?? plans[0];
                  setPlanName(next.name);
                  if (!next.prices.some((p) => p.term === term)) setTerm(next.prices[0].term);
                }}
                className={selectClass}
              >
                {plans.map((p) => (
                  <option key={p.name} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
              <SelectChevron />
            </div>
          </label>
        ) : (
          <input type="hidden" name="plan" value={plan.name} />
        )}
        <label className={`flex flex-col gap-1 ${showPlanSelect ? "" : "col-span-2"}`}>
          <FieldLabel>Duration</FieldLabel>
          <div className="relative">
            <select
              name="term"
              value={selected.term}
              onChange={(e) => setTerm(e.target.value)}
              className={selectClass}
            >
              {plan.prices.map((p) => (
                <option key={p.term} value={p.term}>
                  {p.term}
                </option>
              ))}
            </select>
            <SelectChevron />
          </div>
        </label>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-accent-soft px-4 py-2.5">
        <span className="text-[13px] font-medium text-ink-700">
          {plan.name} · {selected.term}
        </span>
        <span className="text-[18px] font-bold text-ink-900">{selected.price}</span>
      </div>
    </>
  );
}

function RegisterFields({
  plans,
  defaultPlan,
}: {
  plans?: PlanOption[];
  defaultPlan?: string;
}) {
  return (
    <>
      <label className="flex flex-col gap-1">
        <FieldLabel>Enter your full name</FieldLabel>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="Enter your full name"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        <FieldLabel>Mobile Number</FieldLabel>
        <div className="flex overflow-hidden rounded-lg border border-ink-300/60 bg-white focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
          <span className="flex items-center border-r border-ink-300/60 px-3.5 text-[14px] text-ink-700">
            +91
          </span>
          <input
            type="tel"
            name="mobile"
            required
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[6-9][0-9]{9}"
            maxLength={10}
            title="Enter a valid 10-digit mobile number"
            placeholder="Enter phone number"
            className="min-w-0 flex-1 px-3.5 py-2 text-[14px] text-ink-900 placeholder:text-ink-500 focus:outline-none"
          />
        </div>
      </label>
      <label className="flex flex-col gap-1">
        <FieldLabel optional>Email</FieldLabel>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        <FieldLabel>Vehicle Number</FieldLabel>
        <input
          type="text"
          name="vehicle_number"
          required
          autoCapitalize="characters"
          maxLength={13}
          placeholder="e.g. DL01AB1234"
          className={`${inputClass} uppercase placeholder:normal-case`}
        />
      </label>
      {plans?.length ? <PlanPicker plans={plans} defaultPlan={defaultPlan} /> : null}
    </>
  );
}

const demoTypes = [
  "Fleet Operator",
  "Individual Vehicle Owner",
  "Insurance Company",
  "OEM",
  "Roadside Assistance Provider",
  "Dealership",
  "Other",
];

const demoIndustries = [
  "Transportation",
  "Logistics",
  "Insurance",
  "Automotive",
  "Ride-hailing & Mobility",
  "E-commerce & Delivery",
  "Other",
];

const fleetSizes = ["1 – 10", "11 – 50", "51 – 200", "201 – 1000", "1000+"];

function DemoSelect({
  label,
  name,
  options,
  defaultValue,
  placeholder,
}: {
  label: string;
  name: string;
  options: string[];
  defaultValue?: string;
  placeholder?: string;
}) {
  return (
    <label className="flex flex-col gap-1 sm:col-span-2">
      <span className="text-[13px] font-medium text-ink-700">{label}</span>
      <div className="relative">
        <select
          name={name}
          required
          defaultValue={defaultValue ?? ""}
          className={`${inputClass} w-full appearance-none pr-10 invalid:text-ink-500`}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options.map((o) => (
            <option key={o} value={o} className="text-ink-900">
              {o}
            </option>
          ))}
        </select>
        <SelectChevron />
      </div>
    </label>
  );
}

function DemoFields() {
  return (
    <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
      <label className="flex flex-col gap-1">
        <span className="text-[13px] font-medium text-ink-700">Company name</span>
        <input
          type="text"
          name="company"
          required
          autoComplete="organization"
          placeholder="e.g. Acme Logistics"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[13px] font-medium text-ink-700">Full name</span>
        <input
          type="text"
          name="name"
          required
          autoComplete="name"
          placeholder="e.g. Rahul Sharma"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[13px] font-medium text-ink-700">Phone number</span>
        <input
          type="tel"
          name="mobile"
          required
          inputMode="numeric"
          autoComplete="tel-national"
          pattern="[6-9][0-9]{9}"
          maxLength={10}
          title="Enter a valid 10-digit mobile number"
          placeholder="9876543210"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1">
        <span className="text-[13px] font-medium text-ink-700">
          Email <span className="font-normal text-ink-500">(optional)</span>
        </span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          className={inputClass}
        />
      </label>
      <DemoSelect label="Type" name="type" options={demoTypes} defaultValue="Fleet Operator" />
      <DemoSelect
        label="Industry"
        name="industry"
        options={demoIndustries}
        defaultValue="Transportation"
      />
      <DemoSelect
        label="Fleet size"
        name="fleet_size"
        options={fleetSizes}
        placeholder="Select fleet size"
      />
    </div>
  );
}

// Until the payment gateway is wired up, this plan shows the cancelled-payment screen.
const CANCELLED_PAYMENT_PLAN = "Roadcare Plus";

type Payment = { plan: string; term: string; price: string };

function PaymentCancelled({
  payment,
  titleId,
  onPayAgain,
}: {
  payment: Payment;
  titleId: string;
  onPayAgain: () => void;
}) {
  return (
    <div className="py-4 text-center">
      <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-red-50 text-red-500">
        <svg viewBox="0 0 20 20" fill="none" className="h-9 w-9" aria-hidden="true">
          <path
            d="M5 5l10 10M15 5L5 15"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <h3 id={titleId} className="mt-5 text-xl font-bold text-ink-900">
        Payment not completed
      </h3>
      <p className="mt-2 text-[14px] text-ink-700">
        Your payment for LOTS247 {payment.plan} was cancelled, so your subscription
        isn&apos;t active yet. You can try the payment again below.
      </p>
      <div className="mt-5 flex items-center justify-between rounded-lg bg-ink-100 px-4 py-2.5 text-left">
        <span className="text-[13px] font-medium text-ink-700">
          {payment.plan} · {payment.term}
        </span>
        <span className="text-[18px] font-bold text-ink-900">{payment.price}</span>
      </div>
      <button type="button" onClick={onPayAgain} className="btn-primary mt-6 w-full">
        Pay again
      </button>
    </div>
  );
}

const OTP_LENGTH = 4;
const RESEND_SECONDS = 30;

function OtpStep({
  mobile,
  titleId,
  onVerified,
  onChangeNumber,
}: {
  mobile: string;
  titleId: string;
  onVerified: () => void;
  onChangeNumber: () => void;
}) {
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const code = digits.join("");

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const fill = (start: number, value: string) => {
    const chars = value.replace(/\D/g, "").slice(0, OTP_LENGTH - start).split("");
    if (!chars.length) return;
    setDigits((prev) => {
      const next = [...prev];
      chars.forEach((c, i) => (next[start + i] = c));
      return next;
    });
    inputs.current[Math.min(start + chars.length, OTP_LENGTH - 1)]?.focus();
  };

  return (
    <>
      <h3 id={titleId} className="text-xl font-bold text-ink-900">
        Enter verification code
      </h3>
      <p className="mt-2 text-[14px] text-ink-700">
        We sent a {OTP_LENGTH}-digit code to{" "}
        <span className="font-semibold text-ink-900">+91 {mobile}</span>
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          // TODO: verify the code with the OTP backend once it is available.
          if (code.length === OTP_LENGTH) onVerified();
        }}
        className="mt-5 flex flex-col gap-3"
      >
        <span className="text-[13px] font-medium text-ink-700">Enter OTP</span>
        <div className="flex gap-3">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                inputs.current[i] = el;
              }}
              value={d}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={OTP_LENGTH}
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => {
                if (e.target.value === "") {
                  setDigits((prev) => prev.map((v, j) => (j === i ? "" : v)));
                } else {
                  fill(i, e.target.value.replace(d, "") || e.target.value);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !d && i > 0) {
                  inputs.current[i - 1]?.focus();
                }
              }}
              onPaste={(e) => {
                e.preventDefault();
                fill(i, e.clipboardData.getData("text"));
              }}
              className={`h-12 w-12 rounded-xl border-2 bg-white text-center text-lg font-semibold text-ink-900 focus:border-accent focus:outline-none ${
                d ? "border-accent" : "border-ink-300/60"
              }`}
            />
          ))}
        </div>
        <button
          type="submit"
          disabled={code.length !== OTP_LENGTH}
          className="btn-primary mt-2 w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          Verify OTP
        </button>
        <div className="flex items-center justify-between text-[13px]">
          <button
            type="button"
            onClick={onChangeNumber}
            className="font-medium text-ink-700 hover:text-ink-900"
          >
            Change number
          </button>
          {secondsLeft > 0 ? (
            <span className="text-ink-500">Resend OTP in {secondsLeft}s</span>
          ) : (
            <button
              type="button"
              onClick={() => {
                // TODO: request a new code from the OTP backend.
                setDigits(Array(OTP_LENGTH).fill(""));
                setSecondsLeft(RESEND_SECONDS);
                inputs.current[0]?.focus();
              }}
              className="font-semibold text-accent hover:underline"
            >
              Resend OTP
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export function BookDemoButton({
  className,
  children,
  variant = "demo",
  product = "Roadcare",
  plans,
  defaultPlan,
}: Props) {
  const isRegister = variant === "register";
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [otpMobile, setOtpMobile] = useState<string | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [paymentCancelled, setPaymentCancelled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, close]);

  const titleId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setSubmitted(false);
          setOtpMobile(null);
          setPayment(null);
          setPaymentCancelled(false);
          setOpen(true);
        }}
        className={className}
      >
        {children ?? "Book a demo"}
      </button>

      {open && mounted && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4"
        >
          <button
            type="button"
            aria-label="Close dialog"
            onClick={close}
            className="absolute inset-0 h-full w-full bg-ink-900/60 backdrop-blur-sm"
          />
          <div className={`relative w-full ${isRegister ? "max-w-md" : "max-w-xl"} rounded-2xl border border-ink-300/60 bg-white p-6 shadow-card md:p-7`}>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-ink-500 transition-colors hover:bg-ink-100 hover:text-ink-900"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            {paymentCancelled && payment ? (
              <PaymentCancelled
                payment={payment}
                titleId={titleId}
                onPayAgain={() => {
                  // TODO: reopen the payment gateway checkout once it is available.
                  setPaymentCancelled(false);
                  setSubmitted(true);
                }}
              />
            ) : submitted ? (
              <div className="py-4 text-center">
                <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent/15 text-accent">
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-10 w-10"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10l4 4 8-8"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  id={titleId}
                  className="mt-5 text-xl font-bold text-ink-900"
                >
                  {isRegister
                    ? `Thank you for subscribing to LOTS247 ${product}`
                    : "Our team will get in touch with you"}
                </h3>
                {isRegister ? (
                  <>
                    <p className="mt-2 text-[14px] text-ink-700">
                      You can log in to your dashboard using the button below.
                    </p>
                    <a
                      href="https://dashboard.lots247.in/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary mt-6 w-full"
                    >
                      Sign in
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={close}
                    className="btn-primary mt-6 w-full"
                  >
                    Done
                  </button>
                )}
              </div>
            ) : (
              <>
                {otpMobile !== null && (
                  <OtpStep
                    mobile={otpMobile}
                    titleId={titleId}
                    onVerified={() => {
                      // TODO: start the payment gateway checkout here.
                      if (payment?.plan === CANCELLED_PAYMENT_PLAN) {
                        setPaymentCancelled(true);
                      } else {
                        setSubmitted(true);
                      }
                    }}
                    onChangeNumber={() => setOtpMobile(null)}
                  />
                )}
                <div className={otpMobile !== null ? "hidden" : undefined}>
                  <h3
                    id={otpMobile === null ? titleId : undefined}
                    className="text-xl font-bold text-ink-900"
                  >
                    {isRegister ? `Subscribe to ${product}` : "Book a demo"}
                  </h3>
                  {isRegister ? null : (
                    <p className="mt-1.5 text-[14px] text-ink-700">
                      Share a few details and our team will schedule a walkthrough of
                      LOTS247 for your fleet.
                    </p>
                  )}
                  <form
                    action="/api/book-demo"
                    method="post"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (isRegister) {
                        // TODO: send the OTP via the backend once it is available.
                        const data = new FormData(e.currentTarget);
                        const plan = plans?.find((p) => p.name === data.get("plan"));
                        const selected = plan?.prices.find((p) => p.term === data.get("term"));
                        setPayment(
                          plan && selected
                            ? { plan: plan.name, term: selected.term, price: selected.price }
                            : null
                        );
                        setOtpMobile(String(data.get("mobile") ?? ""));
                      } else {
                        setSubmitted(true);
                      }
                    }}
                    className={`mt-4 flex flex-col ${isRegister ? "gap-2.5" : "gap-3"}`}
                  >
                    {isRegister ? (
                      <RegisterFields plans={plans} defaultPlan={defaultPlan} />
                    ) : (
                      <DemoFields />
                    )}
                    <button type="submit" className="btn-primary mt-2 w-full">
                      {isRegister ? "Get Subscription" : "Request demo"}
                    </button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
