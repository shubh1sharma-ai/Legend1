import { PageHeader } from "@/components/admin/PageHeader";
import { InsightForm } from "@/components/admin/InsightForm";

export default function NewInsightPage() {
  return (
    <>
      <PageHeader
        title="New article"
        description="Write an article for the public Insights page. It stays a draft until you publish it."
        backHref="/insights"
        backLabel="Back to Insights"
      />
      <InsightForm submitLabel="Create article" />
    </>
  );
}
