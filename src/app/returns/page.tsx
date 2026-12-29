import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { InfoCard, Prose } from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Returns & Exchanges",
  description:
    "Sugar & Cotton Co. returns and exchanges: 30-day window, free exchanges on sizing, and how to start a return.",
};

const STEPS = [
  {
    step: "01",
    title: "Email us",
    copy: "Send your order number and what you would like to swap to hello@sugarandcottonco.com. No forms, no portal.",
  },
  {
    step: "02",
    title: "Pack it up",
    copy: "Place the unworn item in its original packaging and we will email you a prepaid return label for US orders.",
  },
  {
    step: "03",
    title: "We swap it",
    copy: "Exchanges ship within two business days of your parcel arriving. Refunds post to your original payment in 3–5 days.",
  },
];

export default function ReturnsPage() {
  return (
    <PageShell
      eyebrow="Returns & exchanges"
      title="Sweet styles, sweet second chances"
      intro="If a size or shade is not quite right, we will make it right. Here is how our 30-day returns and exchanges work."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Prose>
            <h2>The 30-day window</h2>
            <p>
              Unworn, unwashed items with tags attached can be returned or exchanged within <strong>30 days of delivery</strong>.
              We ask that pieces are free of smells, pet hair and stains so we can pass them along to our community
              donation partner.
            </p>
            <h2>Exchanges are free</h2>
            <p>
              Need a different size or color? Exchanges ship free within the US — we cover the return label and the
              new shipping. If the new size costs more or less, we will charge or refund the difference.
            </p>
            <h2>What cannot be returned</h2>
            <ul>
              <li>Personalized or hand-lettered items</li>
              <li>Final-sale pieces marked “last chance”</li>
              <li>Items purchased with a gift card beyond the 30-day window</li>
            </ul>
            <h2>Damaged or incorrect items</h2>
            <p>
              Email a photo within 7 days of delivery and we will reprint or refund immediately. There is no need to
              ship the damaged piece back — we would rather you keep it for play clothes.
            </p>
            <h2>Refunds</h2>
            <p>
              Refunds are issued to your original payment method within 3–5 business days of your return arriving at
              the studio. If your payment method has expired, we will issue store credit instead — just let us know
              which you prefer.
            </p>
          </Prose>
        </div>

        <div className="lg:col-span-5">
          <div className="space-y-6">
            {STEPS.map((item) => (
              <div key={item.step} className="rounded-lg border border-gingham/60 bg-ivory p-6">
                <p className="font-script text-3xl text-rose">{item.step}</p>
                <h2 className="mt-1 font-serif text-xl text-chocolate">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-chocolate/70">{item.copy}</p>
              </div>
            ))}
            <InfoCard title="Start a return">
              <p>
                Email{" "}
                <a href="mailto:hello@sugarandcottonco.com" className="text-chocolate underline">
                  hello@sugarandcottonco.com
                </a>{" "}
                with your order number, or use our contact form and we will take it from there.
              </p>
              <Link href="/contact" className="btn-primary !px-5 !py-3 !text-[10px]">
                Contact our studio
              </Link>
            </InfoCard>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
