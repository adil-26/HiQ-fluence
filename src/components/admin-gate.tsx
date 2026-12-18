import type { ReactNode } from "react";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { AdminLoginForm } from "@/components/admin-login-form";

export async function AdminGate({
  workspaceName,
  children,
}: {
  workspaceName: string;
  children: ReactNode;
}) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return (
      <section className="py-16 md:py-24">
        <div className="shell">
          <AdminLoginForm workspaceName={workspaceName} />
        </div>
      </section>
    );
  }
  return <>{children}</>;
}
