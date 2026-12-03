import { Home } from "lucide-react";
import { Link, useLocation } from "react-router";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "~/components/ui/sidebar";
import { daysForYear, dayUrl, years } from "~/puzzles";

export function AppSidebar() {
  const { pathname } = useLocation();
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/"}>
                  <Link to="/">
                    <Home />
                    <span>Home</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {years.map((year) => (
          <SidebarGroup key={year}>
            <SidebarGroupLabel>{year}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {daysForYear(year).map((day) => (
                  <SidebarMenuItem key={day}>
                    <SidebarMenuButton asChild isActive={pathname === dayUrl(year, day)}>
                      <Link to={dayUrl(year, day)}>
                        <span>Day {day}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}
