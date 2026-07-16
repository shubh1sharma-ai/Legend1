import { MetricForm } from "@/components/admin/MetricForm";

export default function NewMetricPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add metric</h1>
      <MetricForm submitLabel="Create metric" />
    </div>
  );
}
