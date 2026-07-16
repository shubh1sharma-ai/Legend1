import { InsightForm } from "@/components/admin/InsightForm";

export default function NewInsightPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">New article</h1>
      <InsightForm submitLabel="Create article" />
    </div>
  );
}
