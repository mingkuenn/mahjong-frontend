import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import UserBlock from "@/components/user-status";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* <AppSidebar /> */}
      <main>{children}</main>
    </SidebarProvider>
  );
}
