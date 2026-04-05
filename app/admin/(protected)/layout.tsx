import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminSession } from "@/lib/admin-auth";
import { formatDate } from "@/lib/utils";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();
  const todayLabel = formatDate(new Date());

  return (
    <AdminShell sessionEmail={session.email} todayLabel={todayLabel}>
      {children}
    </AdminShell>
  );
}
