import { PageHeader } from "@/components/admin/PageHeader";
import { MetricForm } from "@/components/admin/MetricForm";

export default function NewMetricPage() {
  return (
    <>
      <PageHeader
        title="Add metric"
        description="Add a figure to the homepage stat strip. Publish only numbers the firm can substantiate."
        backHref="/metrics"
        backLabel="Back to Metrics"
      />
      <MetricForm submitLabel="Create metric" />
    </>
  );
}
