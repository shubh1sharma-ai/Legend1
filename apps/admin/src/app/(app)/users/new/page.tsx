import { PageHeader } from "@/components/admin/PageHeader";
import { NewUserForm } from "@/components/admin/NewUserForm";

export default function NewUserPage() {
  return (
    <>
      <PageHeader
        title="Add admin user"
        description="Create an account for someone who needs access to this panel."
        backHref="/users"
        backLabel="Back to Admin users"
      />
      <NewUserForm />
    </>
  );
}
