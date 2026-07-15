import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { InsightForm } from "@/components/admin/InsightForm";
import { updateInsight } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditInsightPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const insight = await prisma.insight.findUnique({ where: { id } });
  if (!insight) notFound();

  const updateWithId = updateInsight.bind(null, insight.id);

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Edit {insight.title}</h1>
      <InsightForm
        action={updateWithId}
        submitLabel="Save changes"
        initialValues={{
          slug: insight.slug,
          title: insight.title,
          category: insight.category,
          summary: insight.summary,
          body: insight.body,
          coverImageUrl: insight.coverImageUrl,
          published: insight.published,
        }}
      />
    </div>
  );
}
