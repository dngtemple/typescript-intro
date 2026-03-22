import Header from "@/layout/header";
import { AppSidebar } from "@/components/app-siderbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router";

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full min-w-0">
        <Header />
        <div className="min-w-full px-3 md:px-5 lg:px-6 py-4 md:py-8 bg-gray-50 md:min-h-full font-poppins">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
}
