import { InsightForm } from "@/components/admin/InsightForm";
import { createInsight } from "../actions";

export default function NewInsightPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">New article</h1>
      <InsightForm action={createInsight} submitLabel="Create article" />
    </div>
  );
}
