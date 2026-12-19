import { Suspense } from "react";
import { CallNotification } from "@/components/dashboard/CallNotification";
import { NavigationGuardProvider } from "@/components/dashboard/NavigationGuard";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <NavigationGuardProvider>
    <div className="flex min-h-screen bg-white text-[#18181b]">
      <Sidebar />
      <main className="min-w-0 flex-1 pt-14 lg:pt-0">{children}</main>
      <Suspense>
        <CallNotification />
      </Suspense>
    </div>
    </NavigationGuardProvider>
  );
}
