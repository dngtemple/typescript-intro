import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Home, Settings, Users, BarChart3, ChevronDown } from "lucide-react";
import logo from "@/assets/icons/emp_wins.svg";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { title: "Home", icon: Home, url: "/dashboard/home", children: [] },
  {
    title: "Analytics",
    icon: BarChart3,
    url: null,
    children: [
      { title: "Overview", url: "/analytics/overview" },
      { title: "Reports", url: "/analytics/reports" },
    ],
  },
  {
    title: "Team",
    icon: Users,
    url: null,
    children: [
      { title: "Members", url: "/team/members" },
      { title: "Roles", url: "/team/roles" },
    ],
  },
  { title: "Settings", icon: Settings, url: "/settings", children: [] },
];

export function AppSidebar() {
  const { open, setOpen, isMobile, toggleSidebar } = useSidebar();
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, []);

  return (
    <Sidebar  collapsible="icon">
      <SidebarHeader>
        <img
          src={logo}
          alt="Logo"
          className="w-10 pb-9 mt-5 m-auto cursor-pointer"
          onClick={toggleSidebar}
        />
      </SidebarHeader>

      <SidebarContent className="p-2">
        {navigationItems.map((item) => {
          const hasSub = item.children.length > 0;

          if (!hasSub) {
            const isActive = pathname.includes(item.url!);
            return (
              <SidebarGroup key={item.title}>
                <SidebarGroupContent >
                  <SidebarMenu>
                    <SidebarMenuItem >
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        tooltip={item.title}
                      >
                        <a href={item.url!}>
                          <item.icon  size={24} />
                          <span className="font-medium">{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            );
          }

          const hasActiveSubLink = item.children.some((sub) =>
            pathname.includes(sub.url)
          );

          return (
            <Collapsible
              key={item.title}
              open={open ? openGroupId === item.title : false}
              onOpenChange={(value) => {
                if (open) setOpenGroupId(value ? item.title : null);
              }}
              className={cn(
                "group/collapsible p-0 rounded-md",
                openGroupId === item.title && "bg-primary text-white",
                !open && openGroupId === item.title && "w-fit mx-auto",
                isMobile && "w-full"
              )}
            >
              <SidebarGroup>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        asChild
                        isActive={hasActiveSubLink}
                        tooltip={item.title}
                      >
                        <CollapsibleTrigger
                          onClick={() => {
                            setOpen(true);
                            setOpenGroupId(
                              openGroupId === item.title ? null : item.title
                            );
                          }}
                          className="flex items-center w-full"
                        >
                          <item.icon size={24} />
                          <span className="font-medium">{item.title}</span>
                          <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180" />
                        </CollapsibleTrigger>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>

                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu className="w-full space-y-2 p-2">
                      {item.children.map((sub) => {
                        const isSubActive = pathname.includes(sub.url);
                        return (
                          <SidebarMenuItem key={sub.title}>
                            <SidebarMenuButton
                              asChild
                              isActive={isSubActive}
                              className={cn(
                                "bg-transparent! hover:bg-white/10! rounded-md text-base",
                                isSubActive &&
                                  "bg-white! hover:bg-white! text-primary!"
                              )}
                            >
                              <a href={sub.url} className="text-white pl-10">
                                {sub.title}
                              </a>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>

      <SidebarFooter />
    </Sidebar>
  );
}
