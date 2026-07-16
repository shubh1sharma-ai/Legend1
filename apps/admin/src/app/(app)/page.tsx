"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";

type Stats = {
  peopleCount: number;
  insightsCount: number;
  publishedCount: number;
  jobsCount: number;
  testimonialsCount: number;
  clientsCount: number;
  galleryCount: number;
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({
    peopleCount: 0,
    insightsCount: 0,
    publishedCount: 0,
    jobsCount: 0,
    testimonialsCount: 0,
    clientsCount: 0,
    galleryCount: 0,
  });

  useEffect(() => {
    apiFetch<Stats>("/api/admin/dashboard").then(setStats).catch(console.error);
  }, []);

  const cards = [
    { label: "Lawyer profiles", value: stats.peopleCount, href: "/people" },
    { label: "Insights articles", value: stats.insightsCount, href: "/insights" },
    { label: "Published insights", value: stats.publishedCount, href: "/insights" },
    { label: "Active job openings", value: stats.jobsCount, href: "/careers" },
    { label: "Testimonials", value: stats.testimonialsCount, href: "/testimonials" },
    { label: "Clients", value: stats.clientsCount, href: "/clients" },
    { label: "Gallery images", value: stats.galleryCount, href: "/gallery" },
  ];

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Dashboard</h1>
      <p className="mt-2 text-sm text-ink/60">
        Manage site content shown on the public website. Edit contact details and homepage
        copy under Site &amp; Homepage.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
