import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,

} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { Home, Settings, Users, BarChart3 } from "lucide-react";
import logo from "@/assets/icons/emp_wins.svg";
import { useNavigate } from "react-router-dom";
import { Tooltip, TooltipContent,TooltipTrigger } from "./ui/tooltip";

const navigationItems = [
  { title: "Home", icon: Home, url: "/dashboard/home" },
  {
    title: "Analytics",
    icon: BarChart3,
    children: [
      { title: "Overview", url: "/analytics/overview" },
      { title: "Reports", url: "/analytics/reports" },
    ],
  },
  {
    title: "Team",
    icon: Users,
    children: [
      { title: "Members", url: "/team/members" },
      { title: "Roles", url: "/team/roles" },
    ],
  },
  { title: "Settings", icon: Settings, url: "/settings" },
];

export function AppSidebar() {
  const {toggleSidebar,} = useSidebar()

  const navigate = useNavigate();
  return (
    <Sidebar  collapsible="icon">
      <SidebarHeader className="pb-40 p-9 flex items-center">
        <img onClick={toggleSidebar} src={logo} alt="Logo" className="h-10 cursor-pointer w-10" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-4">
              {navigationItems.map((item) => (
                <SidebarMenuItem   key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url || "#"} className="flex  items-center gap-2">
                      <Tooltip >
                        <TooltipTrigger>
                          <item.icon size={24} />
                        </TooltipTrigger>
                        <TooltipContent side="right">
                          <p>{item.title}</p>
                        </TooltipContent>
                      </Tooltip>
                      <span className="text-xl">{item.title}</span>
                    </a>

                  </SidebarMenuButton>

                  {/* 👇 Sub menu */}
                  {item.children && (
                    <SidebarMenuSub className="gap-2">
                      {item.children.map((sub) => (
                        <SidebarMenuSubItem  key={sub.title}>
                          <SidebarMenuSubButton className="text-l" asChild>
                            <a href={sub.url}>{sub.title}</a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
  ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
