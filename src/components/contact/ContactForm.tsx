"use client";

import { ArrowRight, CircleCheckBig, LoaderCircle, Send } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { FormEvent } from "react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { services } from "@/config/services";
import { site, waLink } from "@/config/site";
import { cn } from "@/lib/cn";

type Values = {
  name: string;
  designation: string;
  specialty: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "submitting" | "success";

const FIELD_LABELS: Record<keyof Values, string> = {
  name: "Full name",
  designation: "Professional designation",
  specialty: "Medical specialty",
  phone: "Phone number",
  email: "Email address",
  service: "Preferred service",
  message: "Message",
};

function validateField(field: keyof Values, value: string): string | undefined {
  switch (field) {
    case "name": {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2) return "Your name looks too short.";
      return undefined;
    }
    case "phone": {
      const compact = value.replace(/[\s-]/g, "");
      if (!compact) return "Please enter your phone number.";
      if (!/^\+?\d{7,15}$/.test(compact))
        return "Enter a valid phone number (7–15 digits, may start with +).";
      return undefined;
    }
    case "email": {
      const trimmed = value.trim();
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed))
        return "Enter a valid email address, e.g. name@example.com.";
      return undefined;
    }
    case "specialty":
      return value ? undefined : "Please select your medical specialty.";
    case "service":
      return value ? undefined : "Please choose the service you're interested in.";
    case "message": {
      const trimmed = value.trim();
      if (!trimmed) return "Please tell us a little about your goals.";
      if (trimmed.length < 10)
        return "A few more words would help us prepare (minimum 10 characters).";
      return undefined;
    }
    default:
      return undefined;
  }
}

function validateAll(values: Values): Errors {
  const errors: Errors = {};
  (Object.keys(values) as (keyof Values)[]).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });
  return errors;
}

const inputClasses = (invalid: boolean) =>
  cn(
    "mt-2 min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-ink-950 transition-colors duration-200 placeholder:text-ink-400 focus:outline-none focus:ring-2",
    invalid
      ? "border-signal-600 focus:border-signal-600 focus:ring-signal-600/25"
      : "border-ink-950/15 focus:border-brand-500 focus:ring-brand-500/25",
  );

/**
 * Lead-generation form — client-side validation with inline errors,
 * a focusable error summary, loading state, and a success panel that
 * hands off to WhatsApp with the inquiry pre-filled.
 *
 * TODO: replace the simulated submit with a real endpoint
 * (e.g. an API route or a form service) when the backend is ready.
 */
export function ContactForm({ initialService }: { initialService?: string }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({
    name: "",
    designation: "",
    specialty: "",
    phone: "",
    email: "",
    service: initialService ?? "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const summaryRef = useRef<HTMLDivElement>(null);
  const fieldRefs = useRef<Partial<Record<keyof Values, HTMLElement | null>>>({});

  const fieldId = (field: keyof Values) => `${uid}-${field}`;

  const setValue = (field: keyof Values, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    if (touched[field]) {
      setErrors((previous) => ({ ...previous, [field]: validateField(field, value) }));
    }
  };

  const handleBlur = (field: keyof Values) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
    setErrors((previous) => ({ ...previous, [field]: validateField(field, values[field]) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const allErrors = validateAll(values);
    setErrors(allErrors);
    setTouched(
      Object.fromEntries((Object.keys(values) as (keyof Values)[]).map((f) => [f, true])),
    );

    if (Object.values(allErrors).some(Boolean)) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    setStatus("submitting");
    // Simulated request — swap for a real endpoint when available.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("success");
  };

  const firstName = values.name.trim().split(/\s+/)[0] || "there";

  const whatsappHandoff = waLink(
    `Hello Stetho Studio! I'm ${values.name.trim()}` +
      (values.designation ? `, ${values.designation.trim()}` : "") +
      (values.specialty ? ` (${values.specialty})` : "") +
      `. I'm interested in: ${values.service}. ` +
      `Message: ${values.message.trim()}`,
  );

  const resetForm = () => {
    setValues({
      name: "",
      designation: "",
      specialty: "",
      phone: "",
      email: "",
      service: "",
      message: "",
    });
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const errorEntries = (Object.keys(errors) as (keyof Values)[]).filter(
    (field) => errors[field],
  );

  return (
    <article className="rounded-3xl border border-ink-950/8 bg-white p-7 shadow-xl shadow-ink-950/5 sm:p-10">
      <h2 className="font-display text-2xl font-semibold text-ink-950">
        Tell us about your practice
      </h2>
      <p className="mt-2 text-sm text-ink-500">
        Fields marked <span aria-hidden="true" className="text-signal-600">*</span> are
        required.
      </p>

      {status === "success" ? (
        <div role="status" className="py-10 text-center">
          <CircleCheckBig className="mx-auto size-14 text-emerald-500" aria-hidden="true" />
          <h3 className="font-display mt-6 text-2xl font-semibold text-ink-950">
            Thank you, {firstName}!
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-500">
            Your inquiry is ready. Our team will review it and reply within one
            business day. For a faster start, send the same details straight to our
            WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappHandoff}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
            >
              <SocialIcon brand="WhatsApp" className="size-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border border-ink-950/15 px-7 py-3 text-sm font-semibold text-ink-950 transition-colors duration-200 hover:border-ink-950/40 hover:bg-ink-950/5"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-8">
          {/* Error summary — focused after a failed submit */}
          {errorEntries.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-2xl border border-signal-600/30 bg-signal-600/8 p-5"
            >
              <p className="text-sm font-semibold text-signal-600">
                Please fix {errorEntries.length}{" "}
                {errorEntries.length === 1 ? "field" : "fields"} before sending:
              </p>
              <ul className="mt-2 list-inside list-disc text-sm">
                {errorEntries.map((field) => (
                  <li key={field}>
                    <a
                      href={`#${fieldId(field)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        fieldRefs.current[field]?.focus();
                      }}
                      className="text-signal-600 underline underline-offset-2 hover:text-signal-500"
                    >
                      {FIELD_LABELS[field]}: {errors[field]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label htmlFor={fieldId("name")} className="block text-sm font-semibold text-ink-900">
                Full name <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <input
                id={fieldId("name")}
                ref={(el) => {
                  fieldRefs.current.name = el;
                }}
                type="text"
                autoComplete="name"
                placeholder="Dr. Ayesha Rahman"
                value={values.name}
                onChange={(e) => setValue("name", e.target.value)}
                onBlur={() => handleBlur("name")}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${fieldId("name")}-error` : undefined}
                className={inputClasses(Boolean(errors.name))}
              />
              {errors.name && (
                <p id={`${fieldId("name")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Designation */}
            <div>
              <label
                htmlFor={fieldId("designation")}
                className="block text-sm font-semibold text-ink-900"
              >
                Professional designation
              </label>
              <input
                id={fieldId("designation")}
                ref={(el) => {
                  fieldRefs.current.designation = el;
                }}
                type="text"
                autoComplete="organization-title"
                placeholder="Consultant Cardiologist"
                value={values.designation}
                onChange={(e) => setValue("designation", e.target.value)}
                onBlur={() => handleBlur("designation")}
                aria-describedby={`${fieldId("designation")}-hint`}
                className={inputClasses(false)}
              />
              <p id={`${fieldId("designation")}-hint`} className="mt-1.5 text-xs text-ink-400">
                e.g. Consultant, Professor, Registrar, Resident Surgeon
              </p>
            </div>

            {/* Specialty */}
            <div>
              <label
                htmlFor={fieldId("specialty")}
                className="block text-sm font-semibold text-ink-900"
              >
                Medical specialty <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <select
                id={fieldId("specialty")}
                ref={(el) => {
                  fieldRefs.current.specialty = el;
                }}
                value={values.specialty}
                onChange={(e) => setValue("specialty", e.target.value)}
                onBlur={() => handleBlur("specialty")}
                aria-required="true"
                aria-invalid={Boolean(errors.specialty)}
                aria-describedby={errors.specialty ? `${fieldId("specialty")}-error` : undefined}
                className={cn(inputClasses(Boolean(errors.specialty)), "cursor-pointer appearance-none")}
              >
                <option value="">Select your specialty</option>
                {site.specialties.map((specialty) => (
                  <option key={specialty} value={specialty}>
                    {specialty}
                  </option>
                ))}
              </select>
              {errors.specialty && (
                <p id={`${fieldId("specialty")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.specialty}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label htmlFor={fieldId("phone")} className="block text-sm font-semibold text-ink-900">
                Phone number <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <input
                id={fieldId("phone")}
                ref={(el) => {
                  fieldRefs.current.phone = el;
                }}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+880 1XXX-XXXXXX"
                value={values.phone}
                onChange={(e) => setValue("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                aria-required="true"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? `${fieldId("phone")}-error` : undefined}
                className={inputClasses(Boolean(errors.phone))}
              />
              {errors.phone && (
                <p id={`${fieldId("phone")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor={fieldId("email")} className="block text-sm font-semibold text-ink-900">
                Email address <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <input
                id={fieldId("email")}
                ref={(el) => {
                  fieldRefs.current.email = el;
                }}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@hospital.com"
                value={values.email}
                onChange={(e) => setValue("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${fieldId("email")}-error` : undefined}
                className={inputClasses(Boolean(errors.email))}
              />
              {errors.email && (
                <p id={`${fieldId("email")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Preferred service */}
            <div>
              <label
                htmlFor={fieldId("service")}
                className="block text-sm font-semibold text-ink-900"
              >
                Preferred service <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <select
                id={fieldId("service")}
                ref={(el) => {
                  fieldRefs.current.service = el;
                }}
                value={values.service}
                onChange={(e) => setValue("service", e.target.value)}
                onBlur={() => handleBlur("service")}
                aria-required="true"
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? `${fieldId("service")}-error` : undefined}
                className={cn(inputClasses(Boolean(errors.service)), "cursor-pointer appearance-none")}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.name}>
                    {service.name}
                  </option>
                ))}
                <option value="Not sure yet">Not sure yet — advise me</option>
              </select>
              {errors.service && (
                <p id={`${fieldId("service")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.service}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor={fieldId("message")}
                className="block text-sm font-semibold text-ink-900"
              >
                Message <span aria-hidden="true" className="text-signal-600">*</span>
              </label>
              <textarea
                id={fieldId("message")}
                ref={(el) => {
                  fieldRefs.current.message = el;
                }}
                rows={5}
                placeholder="Tell us about your practice, your goals, and what you'd like to build online."
                value={values.message}
                onChange={(e) => setValue("message", e.target.value)}
                onBlur={() => handleBlur("message")}
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${fieldId("message")}-error` : undefined}
                className={cn(inputClasses(Boolean(errors.message)), "resize-y")}
              />
              {errors.message && (
                <p id={`${fieldId("message")}-error`} className="mt-2 text-sm text-signal-600">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/25 transition-all duration-200 hover:bg-brand-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? (
                <>
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                <>
                  <Send className="size-4" aria-hidden="true" />
                  Send inquiry
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </button>
            <p className="text-xs text-ink-400">
              Prefer chat?{" "}
              <a
                href={waLink("Hello Stetho Studio! I'd like to discuss my digital presence.")}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-600"
              >
                Message us on WhatsApp
              </a>{" "}
              instead.
            </p>
          </div>
        </form>
      )}
    </article>
  );
}
