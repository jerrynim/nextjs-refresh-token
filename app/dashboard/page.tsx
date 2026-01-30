import { AuthSuspense } from "@/shared/auth/auth-suspense";
import DashboardContents from "./components/dashboard-contents";

export default async function DashboardPage() {

  return (
    <AuthSuspense fallback={<div>dashboardContents loading....</div>}>
      <DashboardContents />
    </AuthSuspense>
  );
}

