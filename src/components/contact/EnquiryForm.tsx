"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { Eyebrow } from "@/components/ui/Eyebrow";
import { siteConfig } from "@/lib/site";

const { contact } = siteConfig;

type FieldName = "name" | "phone" | "email" | "address" | "message";

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const emptyValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  address: "",
  message: "",
};

const fields: {
  name: FieldName;
  label: string;
  type: "text" | "tel" | "email";
  autoComplete: string;
  placeholder: string;
  multiline?: boolean;
  rows?: number;
}[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    autoComplete: "name",
    placeholder: "Your full name",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "+91 00000 00000",
  },
  {
    name: "email",
    label: "E-mail",
    type: "email",
    autoComplete: "email",
    placeholder: "you@example.com",
  },
  {
    name: "address",
    label: "Contact Address",
    type: "text",
    autoComplete: "street-address",
    placeholder: "Where we can reach you",
    multiline: true,
    rows: 3,
  },
  {
    name: "message",
    label: "Enquiry / Message",
    type: "text",
    autoComplete: "off",
    placeholder: "Your dates, the suites you have in mind, or anything you would like to ask",
    multiline: true,
    rows: 5,
  },
];

const fieldIds = Object.fromEntries(
  fields.map((field) => [field.name, `enquiry-${field.name}`]),
) as Record<FieldName, string>;

/** Digits only, so formatting characters never affect the length check. */
function digitsOf(value: string) {
  return value.replace(/\D/g, "");
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }

  const phoneDigits = digitsOf(values.phone);
  if (!/^\+?[\d\s()-]+$/.test(values.phone.trim())) {
    errors.phone = "Use digits only, with an optional leading +.";
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = "Please enter a complete phone number.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.address.trim().length < 5) {
    errors.address = "Please add a contact address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write a short message so we can help.";
  }

  return errors;
}

function buildWhatsAppUrl(values: FormValues) {
  const message = [
    "Hello RiverMist Resort,",
    "",
    "I would like to make an enquiry.",
    "",
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Contact Address: ${values.address.trim()}`,
    "",
    "Message:",
    values.message.trim(),
    "",
    "Please get in touch with me.",
  ].join("\n");

  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Enquiry form.
 *
 * There is no backend: a valid submission is composed into a pre-filled
 * WhatsApp message and opened in a new tab. The visitor still has to press
 * Send inside WhatsApp, which the copy says explicitly both before and after
 * submission. Form values are kept so nothing is lost if the message is not
 * sent or the tab is blocked.
 */
export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    url: string;
    popupBlocked: boolean;
  } | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = event.target.name as FieldName;
    const { value } = event.target;

    setValues((current) => ({ ...current, [name]: value }));

    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: undefined }));
    }
  };

  const handleBlur = (name: FieldName) => {
    const nextErrors = validate({ ...values, [name]: values[name] });
    if (nextErrors[name]) {
      setErrors((current) => ({ ...current, [name]: nextErrors[name] }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstInvalid = fields.find((field) => nextErrors[field.name]);
    if (firstInvalid) {
      setSubmitted(null);
      setNotice("Please complete the highlighted fields before sending.");
      document.getElementById(fieldIds[firstInvalid.name])?.focus();
      return;
    }

    const url = buildWhatsAppUrl(values);
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    setNotice(null);
    setSubmitted({ url, popupBlocked: !opened });
  };

  return (
    <section
      aria-labelledby="enquiry-heading"
      className="bg-ivory pb-24 pt-4 lg:pb-32"
    >
      <div className="container-page">
        <div className="grid gap-8 border-t border-border pt-12 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          <div className="lg:col-span-6">
            <Eyebrow>Enquiries</Eyebrow>

            <h2
              id="enquiry-heading"
              className="mt-5 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-light leading-[1.05] text-foreground"
            >
              Tell us about <span className="italic">your stay.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:pt-12">
            <p className="max-w-lg text-sm leading-[1.9] text-muted">
              Share a few details and your enquiry will open in WhatsApp, ready
              to send. Nothing is submitted from this page, so you can review
              the message before it reaches us.
            </p>
          </div>
        </div>

        {notice ? (
          <p
            role="alert"
            className="mt-10 border border-[#9c4a35]/35 bg-[#9c4a35]/[0.06] px-5 py-4 text-[13px] leading-relaxed text-[#8f4433]"
          >
            {notice}
          </p>
        ) : null}

        {submitted ? (
          <div
            aria-live="polite"
            className="mt-10 flex flex-col gap-4 border border-olive/35 bg-ivory-soft px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
          >
            <div>
              <p className="font-display text-lg leading-snug text-foreground">
                Your enquiry is ready in WhatsApp.
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                {submitted.popupBlocked
                  ? "Your browser blocked the new tab. Open WhatsApp below, then press Send there to deliver your enquiry."
                  : "Press Send in WhatsApp to deliver your enquiry. This page has not sent anything yet."}
              </p>
            </div>

            <a
              href={submitted.url}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex shrink-0 items-center gap-2 border-b border-forest/30 pb-1 text-[9px] uppercase tracking-[0.28em] text-forest transition-colors duration-300 hover:border-gold"
            >
              Open WhatsApp
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.3}
                className="h-3.5 w-3.5"
              />
            </a>
          </div>
        ) : null}

        <form
          noValidate
          onSubmit={handleSubmit}
          aria-describedby="enquiry-note"
          className="mt-10 border border-border bg-ivory-soft p-6 sm:p-8 lg:p-10"
        >
          <div className="divide-y divide-border">
            {fields.map((field) => {
              const id = fieldIds[field.name];
              const error = errors[field.name];
              const describedBy = error ? `${id}-error` : undefined;

              const controlClasses = `w-full border bg-ivory px-4 py-3.5 text-[14px] leading-relaxed text-forest placeholder:text-muted/50 transition-colors duration-300 focus:border-olive focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/45 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-soft ${
                error ? "border-[#9c4a35]/60" : "border-border"
              }`;

              return (
                <div
                  key={field.name}
                  className="grid gap-3 py-6 md:grid-cols-12 md:gap-8 md:py-7"
                >
                  <label
                    htmlFor={id}
                    className="text-[10px] uppercase tracking-[0.24em] text-olive md:col-span-4 md:pt-4"
                  >
                    {field.label}
                    <span aria-hidden="true" className="ml-1 text-gold">
                      *
                    </span>
                  </label>

                  <div className="md:col-span-8">
                    {field.multiline ? (
                      <textarea
                        id={id}
                        name={field.name}
                        rows={field.rows ?? 4}
                        required
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={() => handleBlur(field.name)}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={describedBy}
                        className={`${controlClasses} resize-y`}
                      />
                    ) : (
                      <input
                        id={id}
                        name={field.name}
                        type={field.type}
                        required
                        value={values[field.name]}
                        onChange={handleChange}
                        onBlur={() => handleBlur(field.name)}
                        placeholder={field.placeholder}
                        autoComplete={field.autoComplete}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={describedBy}
                        className={controlClasses}
                      />
                    )}

                    {error ? (
                      <p
                        id={`${id}-error`}
                        role="alert"
                        className="mt-2 text-[11px] leading-relaxed text-[#9c4a35]"
                      >
                        {error}
                      </p>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-6 border-t border-border pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p
              id="enquiry-note"
              className="max-w-sm text-[11px] leading-relaxed text-muted/80"
            >
              Sending opens WhatsApp with your details filled in. Press{" "}
              <span className="text-forest">Send</span> in WhatsApp to deliver
              your enquiry — nothing is sent from this page.
            </p>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-3 self-start border border-forest bg-forest px-7 py-4 text-[9px] uppercase tracking-[0.3em] text-ivory transition-colors duration-300 hover:border-forest-deep hover:bg-forest-deep focus-visible:bg-forest-deep sm:self-auto"
            >
              <MessageCircle
                aria-hidden="true"
                strokeWidth={1.3}
                className="h-3.5 w-3.5"
              />
              Send via WhatsApp
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={1.3}
                className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
