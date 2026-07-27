import { PageHeader } from "@/components/admin/PageHeader";
import { JobForm } from "@/components/admin/JobForm";

export default function NewJobPage() {
  return (
    <>
      <PageHeader
        title="Add opening"
        description="Post a role to the public Careers page."
        backHref="/careers"
        backLabel="Back to Careers"
      />
      <JobForm submitLabel="Create opening" />
    </>
  );
}
