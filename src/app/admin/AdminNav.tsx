import Link from "next/link";

const TABS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/inventory", label: "Inventory" },
  { href: "/admin/orders", label: "Orders" },
];

export default function AdminNav({ current }: { current: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {TABS.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          className={`rounded-md border px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-colors ${
            current === tab.href
              ? "border-chocolate bg-chocolate text-cream"
              : "border-gingham bg-ivory text-chocolate/75 hover:border-chocolate hover:text-chocolate"
          }`}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
