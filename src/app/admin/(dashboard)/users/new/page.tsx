import { requireRole } from "@/lib/dal";
import { AdminRole } from "@/generated/prisma/enums";
import { NewUserForm } from "@/components/admin/NewUserForm";

export default async function NewAdminUserPage() {
  await requireRole(AdminRole.SUPER_ADMIN);

  return (
    <div>
      <h1 className="font-serif text-2xl text-navy-950">Add admin user</h1>
      <NewUserForm />
    </div>
  );
}
