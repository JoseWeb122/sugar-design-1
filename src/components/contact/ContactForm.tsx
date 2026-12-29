"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "Sizing help", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok: boolean; message?: string };
      if (!data.ok) {
        setStatus("error");
        setFeedback(data.message ?? "Please check the form and try again.");
        return;
      }
      setStatus("done");
      setFeedback("Thank you — we will reply within one business day.");
      setForm({ name: "", email: "", subject: "Sizing help", message: "" });
    } catch {
      setStatus("error");
      setFeedback("We could not send that. Please email hello@sugarandcottonco.com.");
    }
  };

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-gingham/60 bg-ivory p-8 text-center"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-rose text-cream">
          <Check className="h-5 w-5" strokeWidth={2} />
        </span>
        <h2 className="mt-5 font-serif text-3xl text-chocolate">Message received</h2>
        <p className="mt-3 text-sm leading-relaxed text-chocolate/70">{feedback}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
          Send another note
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          <span className="eyebrow text-chocolate/70">Your name</span>
          <input
            required
            value={form.name}
            onChange={(event) => set("name", event.target.value)}
            className="field-input mt-2 focus:field-input-focus"
          />
        </label>
        <label>
          <span className="eyebrow text-chocolate/70">Email address</span>
          <input
            required
            type="email"
            value={form.email}
            onChange={(event) => set("email", event.target.value)}
            className="field-input mt-2 focus:field-input-focus"
          />
        </label>
        <label className="sm:col-span-2">
          <span className="eyebrow text-chocolate/70">What can we help with?</span>
          <select
            value={form.subject}
            onChange={(event) => set("subject", event.target.value)}
            className="field-input mt-2 focus:field-input-focus"
          >
            {[
              "Sizing help",
              "Order status",
              "Return or exchange",
              "Personalization request",
              "Bulk or group order",
              "Wholesale",
              "Something else",
            ].map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="eyebrow text-chocolate/70">Message</span>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(event) => set("message", event.target.value)}
            placeholder="Tell us about your little one's height, the occasion, or your order number…"
            className="field-input mt-2 focus:field-input-focus"
          />
        </label>
      </div>

      {status === "error" && (
        <p className="mt-4 rounded-md border border-rose/50 bg-rose/10 px-4 py-3 text-xs text-chocolate">{feedback}</p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary mt-6 w-full !py-4 disabled:opacity-70">
        {status === "loading" ? "Sending…" : "Send message"}
        <Send className="h-3.5 w-3.5" strokeWidth={1.7} />
      </button>
      <p className="mt-3 text-center text-[11px] text-chocolate/50">
        We reply within one business day, Monday through Friday.
      </p>
    </form>
  );
}
