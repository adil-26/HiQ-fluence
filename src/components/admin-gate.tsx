import type { ReactNode } from "react";
import { connection } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin-login-form";

export async function AdminGate({
  workspaceName,
  children,
}: {
  workspaceName: string;
  children: ReactNode;
}) {
  await connection();
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return (
      <section className="flex min-h-screen items-center bg-ink py-16 text-paper">
        <div className="shell">
          <AdminLoginForm workspaceName={workspaceName} />
        </div>
      </section>
    );
  }
  return <>{children}</>;
}
