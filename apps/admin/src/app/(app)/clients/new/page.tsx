import { PageHeader } from "@/components/admin/PageHeader";
import { ClientForm } from "@/components/admin/ClientForm";

export default function NewClientPage() {
  return (
    <>
      <PageHeader
        title="Add client"
        description="Add a client to the public logo wall."
        backHref="/clients"
        backLabel="Back to Clients"
      />
      <ClientForm submitLabel="Create client" />
    </>
  );
}
