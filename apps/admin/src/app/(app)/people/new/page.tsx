import { PageHeader } from "@/components/admin/PageHeader";
import { PersonForm } from "@/components/admin/PersonForm";

export default function NewPersonPage() {
  return (
    <>
      <PageHeader
        title="Add person"
        description="Create a lawyer profile for the public People page."
        backHref="/people"
        backLabel="Back to People"
      />
      <PersonForm submitLabel="Create person" />
    </>
  );
}
