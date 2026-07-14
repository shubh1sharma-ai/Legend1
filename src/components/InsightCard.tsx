import type { Insight } from "@/lib/data/insights";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function InsightCard({ insight }: { insight: Insight }) {
  return (
    <article className="flex flex-col border-t border-line py-8 first:border-t-0 first:pt-0">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brass-500">
        {insight.category}
      </p>
      <h3 className="mt-3 font-serif text-xl text-navy-950 md:text-2xl">
        {insight.title}
      </h3>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        {insight.summary}
      </p>
      <p className="mt-4 text-xs text-ink/45">{formatDate(insight.date)}</p>
    </article>
  );
}
