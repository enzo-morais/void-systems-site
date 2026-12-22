import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions, isStaffMember } from "@/lib/auth-options";
import { DiscloudBots } from "@/components/dashboard/discloud-bots";
import { DashboardShell } from "@/components/dashboard/shell";
import { SiteShell } from "@/components/site/SiteShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bots hospedados — VØID Systems",
  robots: { index: false, follow: false },
};

export default async function DiscloudDashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // staff: dentro do painel staff; cliente: no layout do site
  if (isStaffMember(session)) {
    return (
      <DashboardShell user={session.user}>
        <DiscloudBots embedded />
      </DashboardShell>
    );
  }

  return (
    <SiteShell>
      <div className="pt page">
        <DiscloudBots />
      </div>
    </SiteShell>
  );
}
