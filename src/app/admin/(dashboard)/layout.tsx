import { verifySession } from "@/lib/dal";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await verifySession();
  return <AdminShell session={session}>{children}</AdminShell>;
}
