import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import PageShell, { InfoCard } from "@/components/site/PageShell";
import ContactForm from "@/components/contact/ContactForm";
import { BRAND } from "@/lib/site";
import { HeartDivider } from "@/components/ui/Decor";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Sugar & Cotton Co. studio for sizing help, order questions, personalization or bulk orders.",
};

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="We would love to hear from you"
      title="Contact Our Studio"
      intro="Sizing questions, personalization requests, bulk family orders or just a hello — we answer every note ourselves, usually within one business day."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <ContactForm />
        </div>

        <div className="lg:col-span-6">
          <div className="space-y-6">
            <InfoCard title="Studio details">
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                  {BRAND.address}
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                  <a href={`mailto:${BRAND.email}`} className="text-chocolate underline">
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-rose" strokeWidth={1.5} />
                  <span>
                    {BRAND.phone}
                    <span className="block text-[12px] text-chocolate/55">{BRAND.hours}</span>
                  </span>
                </li>
              </ul>
            </InfoCard>

            <InfoCard title="Fastest answers">
              <p>
                Order status? Use the order lookup on your account page with your order number (SC-XXXXXXX).
              </p>
              <p>
                Sizing? Every product page includes a size chart for baby, children&apos;s and adult measurements, plus
                our full size guide.
              </p>
            </InfoCard>

            <div className="rounded-lg border border-gingham/60 bg-ivory p-6">
              <HeartDivider label="Wholesale & press" />
              <p className="mt-4 text-sm leading-relaxed text-chocolate/70">
                Stocking Sugar &amp; Cotton Co. in your boutique, or writing about us? Email{" "}
                <a href={`mailto:${BRAND.email}`} className="text-chocolate underline">
                  {BRAND.email}
                </a>{" "}
                with “wholesale” or “press” in the subject line and we will send our line sheet.
              </p>
              <p className="mt-3 font-script text-2xl text-rose">Thank you for shopping small.</p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
