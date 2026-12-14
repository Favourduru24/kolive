"use client";

import { useState, type ChangeEvent, type CSSProperties, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, PartyPopper, Pencil } from "lucide-react";
import clsx from "clsx";
import { Field, inputClass, inputErrorClass } from "./formFields";
import { ageGroups } from "@/libs/contents/data";

type FormData = {
  childFirstName: string;
  childLastName: string;
  dob: string;
  gender: string;
  program: string;
  startDate: string;
  parentName: string;
  relationship: string;
  email: string;
  phone: string;
  address: string;
  medical: string;
  heardFrom: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormData, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const initialData: FormData = {
  childFirstName: "",
  childLastName: "",
  dob: "",
  gender: "",
  program: "",
  startDate: "",
  parentName: "",
  relationship: "",
  email: "",
  phone: "",
  address: "",
  medical: "",
  heardFrom: "",
  message: "",
  consent: false,
};

const STEPS = ["Child", "Parent", "Details", "Review"] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateStep(step: number, d: FormData): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!d.childFirstName.trim()) e.childFirstName = "Enter your child's first name.";
    if (!d.childLastName.trim()) e.childLastName = "Enter your child's last name.";
    if (!d.dob) e.dob = "Enter your child's date of birth.";
    else if (new Date(d.dob) > new Date()) e.dob = "Date of birth can't be in the future.";
    if (!d.program) e.program = "Choose a program.";
  }
  if (step === 1) {
    if (!d.parentName.trim()) e.parentName = "Enter your full name.";
    if (!d.relationship) e.relationship = "Choose your relationship to the child.";
    if (!EMAIL_RE.test(d.email)) e.email = "Enter a valid email address.";
    if (d.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a valid phone number.";
  }
  if (step === 2) {
    if (!d.consent) e.consent = "Please confirm to continue.";
  }
  return e;
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AdmissionForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  const [reference, setReference] = useState("");

  const update =
    (key: keyof FormData) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
      setData((d) => ({ ...d, [key]: value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const input = (key: keyof FormData) => clsx(inputClass, errors[key] && inputErrorClass);

  const goNext = () => {
    const e = validateStep(step, data);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goBack = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (step < STEPS.length - 1) {
      goNext();
      return;
    }
    setStatus("submitting");
    setSubmitError("");
    try {
      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; reference?: string; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong.");
      setReference(json.reference ?? "");
      setStatus("success");
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const reset = () => {
    setData(initialData);
    setErrors({});
    setStep(0);
    setStatus("idle");
    setReference("");
  };

  /* ───────── Success ───────── */
  if (status === "success") {
    return (
      <div className="reveal-item flex flex-col items-center rounded-section bg-white p-8 text-center shadow-soft sm:p-12">
        <span className="reveal-item flex h-16 w-16 items-center justify-center rounded-full bg-brand-primary text-white" style={delay(150)}>
          <PartyPopper size={28} />
        </span>
        <h3 className="mt-6 text-2xl font-black tracking-tight text-ink">Application received!</h3>
        <p className="mt-3 max-w-[380px] text-xs font-medium leading-6 text-ink-soft">
          Thank you, {data.parentName.split(" ")[0]}. We&apos;ll contact you within 2 working days to arrange a visit
          for {data.childFirstName}.
        </p>
        {reference && (
          <p className="mt-5 rounded-full bg-surface-muted px-4 py-2 text-[11px] font-extrabold text-ink">
            Reference: {reference}
          </p>
        )}
        <button type="button" onClick={reset} className="secondary-button mt-8">
          Submit another application
        </button>
      </div>
    );
  }

  /* ───────── Review rows ───────── */
  const review: { step: number; title: string; rows: [string, string][] }[] = [
    {
      step: 0,
      title: "Child",
      rows: [
        ["Name", `${data.childFirstName} ${data.childLastName}`],
        ["Date of birth", data.dob],
        ["Gender", data.gender || "—"],
        ["Program", data.program],
        ["Preferred start", data.startDate || "—"],
      ],
    },
    {
      step: 1,
      title: "Parent / guardian",
      rows: [
        ["Name", data.parentName],
        ["Relationship", data.relationship],
        ["Email", data.email],
        ["Phone", data.phone],
        ["Address", data.address || "—"],
      ],
    },
    {
      step: 2,
      title: "Details",
      rows: [
        ["Medical / allergies", data.medical || "None"],
        ["Heard about us", data.heardFrom || "—"],
        ["Message", data.message || "—"],
      ],
    },
  ];

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-section bg-white p-6 shadow-soft sm:p-10">
      {/* Progress */}
      <ol className="relative mb-10 flex items-center justify-between">
        <div aria-hidden="true" className="absolute left-4 right-4 top-4 h-0.5 bg-brand-border" />
        <div
          aria-hidden="true"
          className="absolute left-4 top-4 h-0.5 bg-brand-primary transition-all duration-500"
          style={{ width: `calc((100% - 2rem) * ${step / (STEPS.length - 1)})` }}
        />
        {STEPS.map((label, i) => {
          const done = i < step;
          const current = i === step;
          return (
            <li key={label} className="relative flex flex-col items-center gap-2" aria-current={current ? "step" : undefined}>
              <span
                className={clsx(
                  "flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-black transition-all duration-300",
                  done && "bg-brand-primary text-white",
                  current && "scale-110 bg-brand-primary text-white ring-4 ring-brand-primary/20",
                  !done && !current && "border-2 border-brand-border bg-white text-ink-soft"
                )}
              >
                {done ? <Check size={14} strokeWidth={3} /> : i + 1}
              </span>
              <span className={clsx("text-[10px] font-extrabold", current ? "text-ink" : "text-ink-soft")}>{label}</span>
            </li>
          );
        })}
      </ol>

      {/* Step content: remounts per step so it animates in */}
      <div key={step} className="reveal-item">
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <h3 className="text-lg font-black tracking-tight text-ink sm:col-span-2">Tell us about your child</h3>
            <Field label="First name" error={errors.childFirstName}>
              <input value={data.childFirstName} onChange={update("childFirstName")} className={input("childFirstName")} autoComplete="off" />
            </Field>
            <Field label="Last name" error={errors.childLastName}>
              <input value={data.childLastName} onChange={update("childLastName")} className={input("childLastName")} autoComplete="off" />
            </Field>
            <Field label="Date of birth" error={errors.dob}>
              <input type="date" value={data.dob} onChange={update("dob")} className={input("dob")} />
            </Field>
            <Field label="Gender (optional)">
              <select value={data.gender} onChange={update("gender")} className={input("gender")}>
                <option value="">Select</option>
                <option>Girl</option>
                <option>Boy</option>
                <option>Prefer not to say</option>
              </select>
            </Field>
            <Field label="Program" error={errors.program}>
              <select value={data.program} onChange={update("program")} className={input("program")}>
                <option value="">Choose a program</option>
                {ageGroups.map((g) => (
                  <option key={g.name} value={g.name}>
                    {g.name} ({g.ages})
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Preferred start month (optional)">
              <input type="month" value={data.startDate} onChange={update("startDate")} className={input("startDate")} />
            </Field>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <h3 className="text-lg font-black tracking-tight text-ink sm:col-span-2">Parent or guardian details</h3>
            <Field label="Full name" error={errors.parentName}>
              <input value={data.parentName} onChange={update("parentName")} className={input("parentName")} autoComplete="name" />
            </Field>
            <Field label="Relationship to child" error={errors.relationship}>
              <select value={data.relationship} onChange={update("relationship")} className={input("relationship")}>
                <option value="">Select</option>
                <option>Mother</option>
                <option>Father</option>
                <option>Guardian</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Email" error={errors.email}>
              <input type="email" value={data.email} onChange={update("email")} className={input("email")} autoComplete="email" />
            </Field>
            <Field label="Phone / WhatsApp" error={errors.phone}>
              <input type="tel" value={data.phone} onChange={update("phone")} className={input("phone")} autoComplete="tel" />
            </Field>
            <Field label="Home address (optional)" className="sm:col-span-2">
              <input value={data.address} onChange={update("address")} className={input("address")} autoComplete="street-address" />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-5">
            <h3 className="text-lg font-black tracking-tight text-ink">A few more details</h3>
            <Field label="Medical conditions or allergies (optional)" hint="Anything our team should know to keep your child safe.">
              <textarea rows={3} value={data.medical} onChange={update("medical")} className={clsx(input("medical"), "resize-y")} />
            </Field>
            <Field label="How did you hear about us? (optional)">
              <select value={data.heardFrom} onChange={update("heardFrom")} className={input("heardFrom")}>
                <option value="">Select</option>
                <option>Friend or family</option>
                <option>Social media</option>
                <option>Google search</option>
                <option>Walked past</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="Anything else you'd like to share? (optional)">
              <textarea rows={3} value={data.message} onChange={update("message")} className={clsx(input("message"), "resize-y")} />
            </Field>
            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-surface-muted p-4">
                <input
                  type="checkbox"
                  checked={data.consent}
                  onChange={update("consent")}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-brand-primary)]"
                />
                <span className="text-[11px] font-medium leading-relaxed text-ink">
                  I confirm the information is correct and agree to Ave Maria contacting me about this application.
                </span>
              </label>
              {errors.consent && (
                <span role="alert" className="text-[10px] font-bold text-red-600">
                  {errors.consent}
                </span>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h3 className="text-lg font-black tracking-tight text-ink">Review your application</h3>
            {review.map((section) => (
              <div key={section.title} className="rounded-xl border border-brand-border p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase tracking-wider text-ink">{section.title}</h4>
                  <button
                    type="button"
                    onClick={() => setStep(section.step)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-brand-primary hover:underline"
                  >
                    <Pencil size={12} /> Edit
                  </button>
                </div>
                <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {section.rows.map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-[10px] font-bold text-ink-soft">{label}</dt>
                      <dd className="text-xs font-bold text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
            {status === "error" && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[11px] font-bold text-red-700">
                {submitError} Please try again.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex items-center justify-between gap-3 border-t border-brand-border pt-6">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="secondary-button disabled:pointer-events-none disabled:opacity-0"
        >
          <ArrowLeft size={14} className="mr-2" /> Back
        </button>

        <button type="submit" disabled={status === "submitting"} className="primary-button hero-shine group disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <Loader2 size={14} className="mr-2 animate-spin" /> Sending…
            </>
          ) : step === STEPS.length - 1 ? (
            <>
              Submit Application <Check size={14} className="ml-2" />
            </>
          ) : (
            <>
              Continue <ArrowRight size={14} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}