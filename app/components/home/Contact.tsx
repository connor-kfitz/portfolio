"use client";

import Link from "next/link";
import clsx from "clsx";
import CopyEmailButton from "../shared/CopyEmailButton";
import ScrollReveal from "../shared/ScrollReveal";
import SocialLinks from "../shared/SocialLinks";

import { useEffect, useRef, useState } from "react";
import { CircleAlert, Send } from "lucide-react";
import { contactEmail, linkedinUrl } from "@/app/lib/constants";
import {
  CONTACT_FIELDS,
  EMAIL_MAX_LENGTH,
  MESSAGE_COUNTER_THRESHOLD,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  validateContactField,
  validateContactForm
} from "@/app/lib/contactForm";
import type { ContactErrors, ContactField, ContactFormValues } from "@/app/lib/contactForm";

type SendStatus = "idle" | "sending" | "launching" | "sent";

const LAUNCH_DURATION_MS = 450;

const EMPTY_FORM: ContactFormValues = { name: "", email: "", message: "" };

function getSendErrorMessage(status: number | null) {
  if (status === null) return "I couldn't reach the server. Check your connection and try again.";
  if (status === 400) return "Some of the details didn't come through. Check your name, email and message, then try again.";
  if (status === 429) return "You've sent a few messages in a short time. Give it about 10 minutes before trying again.";
  return "My mail service didn't accept the message. Try again in a moment.";
}

function fieldClassName(invalid: boolean) {
  return clsx(
    "w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted-foreground transition-[border-color,box-shadow] duration-150 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent",
    invalid ? "border-destructive" : "border-input hover:border-foreground/50"
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="contact-field-error mt-2 flex items-start gap-1.5 text-sm text-destructive">
      <CircleAlert className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true"/>
      {message}
    </p>
  );
}

export default function ContactSection() {

  const [formData, setFormData] = useState<ContactFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<SendStatus>("idle");
  const [sendError, setSendError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  const sentHeadingRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const returnFocusToForm = useRef(false);

  useEffect(() => {
    if (status === "sent") {
      sentHeadingRef.current?.focus();
    } else if (status === "idle" && returnFocusToForm.current) {
      returnFocusToForm.current = false;
      nameInputRef.current?.focus();
    }
  }, [status]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as ContactField;
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: validateContactField(field, value) }));
    }
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as ContactField;
    if (!e.target.value) return;
    setErrors((prev) => ({ ...prev, [field]: validateContactField(field, e.target.value) }));
  }

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status !== "idle") return;

    const nextErrors = validateContactForm(formData);
    setErrors(nextErrors);
    const firstInvalid = CONTACT_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSendError(null);
    setStatus("sending");

    let res: Response;
    try {
      res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          reference: honeypot,
          startedAt
        })
      });
    } catch (err) {
      console.error("Email error", err);
      setSendError(getSendErrorMessage(null));
      setStatus("idle");
      return;
    }

    if (!res.ok) {
      setSendError(getSendErrorMessage(res.status));
      setStatus("idle");
      return;
    }

    setStatus("launching");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      await new Promise((resolve) => setTimeout(resolve, LAUNCH_DURATION_MS));
    }

    setSentTo({ name: formData.name.trim().split(/\s+/)[0], email: formData.email.trim() });
    setFormData(EMPTY_FORM);
    setErrors({});
    setStatus("sent");
  }

  const handleSendAnother = () => {
    returnFocusToForm.current = true;
    setStartedAt(Date.now());
    setStatus("idle");
  }

  const messageRemaining = MESSAGE_MAX_LENGTH - formData.message.length;
  const showMessageCount = formData.message.length >= MESSAGE_COUNTER_THRESHOLD;
  const isSent = status === "sent";
  const isBusy = status === "sending" || status === "launching";

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-background">
      <div className="section-container">
        <ScrollReveal as="div" className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">

          {/* Intro & Direct Channels */}
          <div className="reveal-text lg:col-span-5">
            <h2 id="contact-title" className="section-title text-foreground">Let&apos;s Work Together</h2>
            <p className="text-lg text-muted-foreground text-pretty max-w-[34rem]">
              For inquiries or collaborations, feel free to send a message.
              I usually reply within a day or two.
            </p>

            <dl className="mt-10 border-t border-border divide-y divide-border">
              <div className="py-5">
                <dt className="text-sm text-muted-foreground mb-2">Email</dt>
                <dd className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={`mailto:${contactEmail}`}
                    className="break-all font-medium text-foreground underline-offset-4 hover:text-primary hover:underline transition-colors"
                  >
                    {contactEmail}
                  </a>
                  <CopyEmailButton/>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm text-muted-foreground mb-1">Location</dt>
                <dd className="font-medium text-foreground">Ajax, ON</dd>
              </div>
              <div className="py-5">
                <dt className="text-sm text-muted-foreground mb-3">Profiles</dt>
                <dd>
                  <SocialLinks className="gap-3"/>
                </dd>
              </div>
            </dl>
          </div>

          {/* Contact Form */}
          <div className="reveal-media [--reveal-x:48px] lg:col-span-7 grid rounded-2xl border border-border bg-card p-6 md:p-10 shadow-card">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={isBusy}
              aria-label="Send me a message"
              inert={isSent}
              className={clsx(
                "col-start-1 row-start-1 space-y-6 transition-[opacity,visibility] duration-300",
                isSent && "invisible opacity-0"
              )}
            >
              <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                <label htmlFor="reference">Leave this field empty</label>
                <input
                  type="text"
                  id="reference"
                  name="reference"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  maxLength={NAME_MAX_LENGTH}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={fieldClassName(!!errors.name)}
                  placeholder="Iron Fist Alexander"
                />
                <FieldError id="name-error" message={errors.name}/>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  spellCheck={false}
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  maxLength={EMAIL_MAX_LENGTH}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={fieldClassName(!!errors.email)}
                  placeholder="alexander@jarburg.com"
                />
                <FieldError id="email-error" message={errors.email}/>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  maxLength={MESSAGE_MAX_LENGTH}
                  rows={6}
                  aria-invalid={!!errors.message}
                  aria-describedby={clsx(errors.message && "message-error", showMessageCount && "message-count") || undefined}
                  className={clsx(fieldClassName(!!errors.message), "resize-y min-h-36")}
                  placeholder="The role and team, or what you'd like to build"
                />
                <FieldError id="message-error" message={errors.message}/>
                {showMessageCount && (
                  <p
                    id="message-count"
                    className={clsx(
                      "mt-2 text-sm tabular-nums",
                      messageRemaining === 0 ? "text-destructive" : "text-muted-foreground"
                    )}
                  >
                    {messageRemaining.toLocaleString()} characters left
                  </p>
                )}
              </div>

              <div role="alert">
                {sendError && (
                  <div className="contact-alert rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm">
                    <p className="flex items-start gap-2 font-medium text-foreground">
                      <CircleAlert className="w-4 h-4 mt-0.5 shrink-0 text-destructive" aria-hidden="true"/>
                      {sendError}
                    </p>
                    <p className="mt-2 pl-6 text-muted-foreground">
                      Your message is still here. You can also email me directly at{" "}
                      <a href={`mailto:${contactEmail}`} className="font-medium text-foreground underline underline-offset-4 hover:text-primary break-all">
                        {contactEmail}
                      </a>
                      .
                    </p>
                    <CopyEmailButton className="mt-3 ml-6"/>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isBusy}
                className="btn-primary cursor-pointer w-full px-8 py-4 rounded-xl font-medium transition-all hover:shadow-lg hover:shadow-primary/20 disabled:cursor-wait overflow-hidden flex items-center justify-center gap-2"
              >
                {status === "launching" || isSent ? "Sent" : isBusy ? "Sending…" : "Send Message"}
                <Send className="contact-plane w-4 h-4" data-state={status} aria-hidden="true"/>
              </button>
            </form>

            {/* Sent Confirmation */}
            {isSent && (
              <div className="contact-sent col-start-1 row-start-1 self-center flex flex-col items-start">
                <svg className="contact-sent-mark w-14 h-14 text-primary" viewBox="0 0 56 56" fill="none" aria-hidden="true">
                  <circle className="contact-sent-ring" cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="2" pathLength={1}/>
                  <path className="contact-sent-check" d="M18 29 l7 7 l13 -15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1}/>
                </svg>
                <h3
                  ref={sentHeadingRef}
                  tabIndex={-1}
                  className="mt-6 text-2xl md:text-3xl font-bold text-card-foreground break-words focus:outline-none"
                >
                  Thanks, {sentTo.name}.
                </h3>
                <p className="mt-3 text-muted-foreground text-pretty max-w-md">
                  Your message is on its way to me. I usually reply within a day or two, so keep an eye on{" "}
                  <span className="font-medium text-foreground break-all">{sentTo.email}</span>.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSendAnother}
                    className="cursor-pointer px-5 py-3 rounded-xl border-2 border-foreground/20 text-foreground font-medium hover:border-primary hover:text-primary transition-colors"
                  >
                    Send another message
                  </button>
                  <Link
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl font-medium text-primary hover:bg-primary/10 transition-colors"
                  >
                    Connect on LinkedIn
                    <span className="sr-only"> (opens in new tab)</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
