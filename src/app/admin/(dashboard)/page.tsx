import Link from "next/link";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const [peopleCount, insightsCount, publishedCount] = await Promise.all([
    prisma.person.count(),
    prisma.insight.count(),
    prisma.insight.count({ where: { published: true } }),
  ]);

  const cards = [
    { label: "Lawyer profiles", value: peopleCount, href: "/admin/people" },
    { label: "Insights articles", value: insightsCount, href: "/admin/insights" },
    { label: "Published insights", value: publishedCount, href: "/admin/insights" },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Dashboard</h1>
      <p className="mt-2 text-sm text-ink/60">
        Manage the firm&apos;s people and insights content shown on the
        public site.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-sm border border-line bg-white p-6 transition-colors hover:border-navy-950"
          >
            <p className="text-3xl font-semibold text-navy-950">{card.value}</p>
            <p className="mt-1 text-sm text-ink/60">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
