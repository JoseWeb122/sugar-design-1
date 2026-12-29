"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, smsConsent }),
      });
      const data = (await response.json()) as { ok: boolean; message: string };
      if (!data.ok) {
        setStatus("error");
        setMessage(data.message);
        return;
      }
      setStatus("done");
      setMessage(data.message);
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-md border border-cream/40 bg-cream/10 px-6 py-7 text-center"
      >
        <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-cream text-rose">
          <Check className="h-5 w-5" strokeWidth={2} />
        </span>
        <p className="mt-4 font-serif text-2xl text-cream">You&apos;re on the list</p>
        <p className="mt-2 text-sm text-cream/80">{message}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="mx-auto w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email address"
          className="w-full rounded-md border border-cream/40 bg-cream/10 px-4 py-3.5 text-sm text-cream placeholder:text-cream/60 focus:border-cream focus:bg-cream/15 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="btn-base shrink-0 bg-cream text-chocolate hover:bg-white disabled:opacity-70"
        >
          {status === "loading" ? "Joining…" : "Join the list"}
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="sr-only" htmlFor="newsletter-phone">
            Mobile number (optional)
          </label>
          <input
            id="newsletter-phone"
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            placeholder="Mobile number (optional)"
            className="w-full rounded-md border border-cream/30 bg-cream/5 px-4 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-cream focus:outline-none"
          />
        </div>
        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-cream/80">
          <input
            type="checkbox"
            checked={smsConsent}
            onChange={(event) => setSmsConsent(event.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-cream"
          />
          <span>
            Text me occasional drops and offers. Consent is optional — message and data rates may apply, reply STOP to
            opt out.
          </span>
        </label>
      </div>

      {status === "error" && <p className="mt-3 text-xs text-cream">{message}</p>}
      <p className="mt-3 text-[11px] text-cream/60">
        By subscribing you agree to our Privacy Policy. Unsubscribe any time.
      </p>
    </form>
  );
}
