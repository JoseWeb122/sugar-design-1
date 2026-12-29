import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "Sugar & Cotton Co. size guide for baby, children's and adult unisex apparel with height, weight and garment measurements.",
};

const TABLES = [
  {
    title: "Baby (0–24 months)",
    columns: ["Size", "Weight", "Height", "Age"],
    rows: [
      ["0-3M", "7–12 lb", "20–23 in", "0–3 months"],
      ["3-6M", "12–17 lb", "23–26 in", "3–6 months"],
      ["6-12M", "17–22 lb", "26–29 in", "6–12 months"],
      ["12-18M", "22–26 lb", "29–32 in", "12–18 months"],
      ["18-24M", "26–30 lb", "32–35 in", "18–24 months"],
    ],
  },
  {
    title: "Children (2T–8)",
    columns: ["Size", "Height", "Chest", "Waist"],
    rows: [
      ["2T", "33–35 in", "20.5 in", "20 in"],
      ["3T", "36–38 in", "21 in", "20.5 in"],
      ["4T", "39–41 in", "22 in", "21 in"],
      ["5/6", "42–46 in", "23.5 in", "21.5 in"],
      ["7/8", "47–51 in", "25 in", "22.5 in"],
    ],
  },
  {
    title: "Adult unisex",
    columns: ["Size", "Chest", "Body length", "Sleeve"],
    rows: [
      ["S", "34–37 in", "27 in", "8 in"],
      ["M", "38–41 in", "28 in", "8.25 in"],
      ["L", "42–45 in", "29 in", "8.5 in"],
      ["XL", "46–49 in", "30 in", "8.75 in"],
      ["2XL", "50–53 in", "31 in", "9 in"],
      ["3XL", "54–57 in", "32 in", "9.25 in"],
    ],
  },
];

export default function SizeGuidePage() {
  return (
    <PageShell
      eyebrow="Size guide"
      title="Find the sweet spot"
      intro="Our tees are unisex and pre-washed, so they will not shrink noticeably. Measure a favorite piece at home and compare it to the garment measurements below."
    >
      <div className="space-y-10">
        {TABLES.map((table) => (
          <div key={table.title} className="rounded-lg border border-gingham/60 bg-ivory p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-chocolate">{table.title}</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-gingham">
                    {table.columns.map((column) => (
                      <th
                        key={column}
                        className="py-2.5 pr-4 text-[10px] font-medium uppercase tracking-[0.16em] text-chocolate/60"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row[0]} className="border-b border-gingham/40 last:border-0">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${index}`}
                          className={`py-3 pr-4 ${index === 0 ? "font-medium text-chocolate" : "text-chocolate/70"}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-lg border border-gingham/60 bg-ivory p-8">
        <h2 className="font-serif text-2xl text-chocolate">Between sizes?</h2>
        <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-chocolate/75">
          <li>· Size up for a relaxed, lived-in fit that layers over long sleeves.</li>
          <li>· Size down for a more tailored look.</li>
          <li>· Baby pieces already include extra room for cloth diapers.</li>
          <li>· Matching family sets use the same child and adult charts above.</li>
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Ask a stylist
          </Link>
          <Link href="/collections/matching-family" className="btn-outline">
            Shop matching sets
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
