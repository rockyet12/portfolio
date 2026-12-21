"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import {
  buildLeadMailtoUrl,
  buildLeadWhatsAppUrl,
  emptyLeadValues,
  leadFieldLimits,
  leadFieldOrder,
  leadFormCopy,
  validateLead,
  type LeadField,
  type LeadValues,
} from "@/lib/lead-form";
import { IconArrowRight, IconMail } from "@/components/icons";

type Props = {
  defaultBusiness?: string;
  defaultMessage?: string;
  titleAs?: "h2" | "h3";
  className?: string;
};

const baseFieldClass =
  "w-full border bg-ink-2 px-3 py-2.5 text-[0.9rem] leading-relaxed text-fg placeholder:text-muted transition-colors";

const labelClass =
  "block font-mono text-[0.62rem] tracking-[0.14em] text-muted uppercase";

const errorClass =
  "mt-1.5 font-mono text-[0.68rem] leading-relaxed text-warm";

export function LeadForm({
  defaultBusiness = "",
  defaultMessage = "",
  titleAs: Heading = "h3",
  className,
}: Props) {
  const { t, lang } = useLang();
  const baseId = useId();

  const [values, setValues] = useState<LeadValues>(() => ({
    ...emptyLeadValues,
    business: defaultBusiness,
    message: defaultMessage,
  }));
  const [touched, setTouched] = useState<Partial<Record<LeadField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const businessRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const refs: Record<
    LeadField,
    { current: HTMLInputElement | HTMLTextAreaElement | null }
  > = {
    name: nameRef,
    business: businessRef,
    contact: contactRef,
    message: messageRef,
  };

  const errors = validateLead(values, lang);
  const errorFor = (field: LeadField) =>
    submitted || touched[field] ? errors[field] : undefined;

  const idFor = (field: LeadField) => `${baseId}-${field}`;
  const errorIdFor = (field: LeadField) => `${baseId}-${field}-error`;
  const businessHelpId = `${baseId}-business-help`;
  const titleId = `${baseId}-title`;

  const setField = (field: LeadField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (status) setStatus(null);
  };

  const markTouched = (field: LeadField) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const inputClass = (field: LeadField) => {
    const invalid = Boolean(errorFor(field));
    return `${baseFieldClass} ${
      invalid ? "border-accent" : "border-line-2 focus:border-accent"
    }`;
  };

  const validateAndFocus = () => {
    setSubmitted(true);
    const current = validateLead(values, lang);
    const firstInvalid = leadFieldOrder.find((field) => current[field]);

    if (firstInvalid) {
      setStatus(t(leadFormCopy.fixErrors));
      refs[firstInvalid].current?.focus();
      return false;
    }

    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateAndFocus()) return;

    // Un <a> real con target y rel evita el problema de window.open con
    // "noopener": algunos navegadores devuelven null aunque la pestaña se abra,
    // lo que hacía que el fallback navegara también la pestaña actual.
    const url = buildLeadWhatsAppUrl(values, lang);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setStatus(t(leadFormCopy.whatsappOpened));
  };

  const handleEmail = () => {
    if (!validateAndFocus()) return;

    window.location.href = buildLeadMailtoUrl(values, lang);
    setStatus(t(leadFormCopy.emailOpened));
  };

  const renderError = (field: LeadField) => {
    const error = errorFor(field);
    if (!error) return null;

    return (
      <p id={errorIdFor(field)} role="alert" className={errorClass}>
        {error}
      </p>
    );
  };

  return (
    <div className={className ?? "border border-line p-5 sm:p-7"}>
      <p className="mono-xs">{t(leadFormCopy.kicker)}</p>
      <Heading
        id={titleId}
        className="display mt-3 text-[1.5rem] leading-[1.05] sm:text-[2rem]"
      >
        {t(leadFormCopy.title)}
      </Heading>
      <p className="mt-4 max-w-xl text-[0.88rem] leading-relaxed text-muted">
        {t(leadFormCopy.body)}
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        aria-labelledby={titleId}
        className="mt-7 grid gap-5"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={idFor("name")} className={labelClass}>
              {t(leadFormCopy.labels.name)}
            </label>
            <input
              ref={nameRef}
              id={idFor("name")}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={leadFieldLimits.name}
              value={values.name}
              onChange={(event) => setField("name", event.target.value)}
              onBlur={markTouched("name")}
              aria-invalid={Boolean(errorFor("name"))}
              aria-describedby={errorFor("name") ? errorIdFor("name") : undefined}
              placeholder={t(leadFormCopy.placeholders.name)}
              className={`mt-2 ${inputClass("name")}`}
            />
            {renderError("name")}
          </div>

          <div>
            <label htmlFor={idFor("business")} className={labelClass}>
              {t(leadFormCopy.labels.business)}
            </label>
            <input
              ref={businessRef}
              id={idFor("business")}
              name="business"
              type="text"
              autoComplete="organization"
              maxLength={leadFieldLimits.business}
              value={values.business}
              onChange={(event) => setField("business", event.target.value)}
              onBlur={markTouched("business")}
              aria-invalid={Boolean(errorFor("business"))}
              aria-describedby={
                errorFor("business")
                  ? `${businessHelpId} ${errorIdFor("business")}`
                  : businessHelpId
              }
              placeholder={t(leadFormCopy.placeholders.business)}
              className={`mt-2 ${inputClass("business")}`}
            />
            <p
              id={businessHelpId}
              className="mt-1.5 font-mono text-[0.64rem] leading-relaxed text-muted/85"
            >
              {t(leadFormCopy.businessHelp)}
            </p>
            {renderError("business")}
          </div>
        </div>

        <div>
          <label htmlFor={idFor("contact")} className={labelClass}>
            {t(leadFormCopy.labels.contact)}
          </label>
          <input
            ref={contactRef}
            id={idFor("contact")}
            name="contact"
            type="text"
            autoComplete="on"
            required
            maxLength={leadFieldLimits.contact}
            value={values.contact}
            onChange={(event) => setField("contact", event.target.value)}
            onBlur={markTouched("contact")}
            aria-invalid={Boolean(errorFor("contact"))}
            aria-describedby={errorFor("contact") ? errorIdFor("contact") : undefined}
            placeholder={t(leadFormCopy.placeholders.contact)}
            className={`mt-2 ${inputClass("contact")}`}
          />
          {renderError("contact")}
        </div>

        <div>
          <label htmlFor={idFor("message")} className={labelClass}>
            {t(leadFormCopy.labels.message)}
          </label>
          <textarea
            ref={messageRef}
            id={idFor("message")}
            name="message"
            rows={4}
            required
            maxLength={leadFieldLimits.message}
            value={values.message}
            onChange={(event) => setField("message", event.target.value)}
            onBlur={markTouched("message")}
            aria-invalid={Boolean(errorFor("message"))}
            aria-describedby={errorFor("message") ? errorIdFor("message") : undefined}
            placeholder={t(leadFormCopy.placeholders.message)}
            className={`mt-2 resize-y ${inputClass("message")}`}
          />
          {renderError("message")}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button type="submit" className="btn-comic w-full justify-center sm:w-auto">
            {t(leadFormCopy.submitWhatsapp)}
            <IconArrowRight width={14} height={14} />
          </button>
          <button
            type="button"
            onClick={handleEmail}
            className="btn-comic-ghost w-full justify-center sm:w-auto"
          >
            <IconMail width={14} height={14} />
            {t(leadFormCopy.submitEmail)}
          </button>
        </div>

        <p
          role="status"
          aria-live="polite"
          className="min-h-[1.1em] font-mono text-[0.68rem] leading-relaxed text-muted"
        >
          {status}
        </p>

        <p className="border-t border-line pt-4 font-mono text-[0.66rem] leading-relaxed text-muted/85">
          {t(leadFormCopy.privacyNote)}{" "}
          <Link
            href="/privacidad"
            className="link-underline text-fg/85 transition-colors hover:text-accent"
          >
            {t({ es: "Política de privacidad", en: "Privacy policy" })}
          </Link>
        </p>
      </form>
    </div>
  );
}
