import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { getVerifiedAdmin } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await getVerifiedAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  return <AdminDashboardClient userEmail={admin.user.email || ""} />;
}
