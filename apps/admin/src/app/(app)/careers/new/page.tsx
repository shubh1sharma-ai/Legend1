import { JobForm } from "@/components/admin/JobForm";

export default function NewJobPage() {
  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add opening</h1>
      <JobForm submitLabel="Create opening" />
    </div>
  );
}
