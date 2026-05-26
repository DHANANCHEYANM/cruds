"use client";

import * as React from "react";
import Image, { StaticImageData } from "next/image";

import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
type LogoType = React.ElementType | StaticImageData;
const renderLogo = (logo: LogoType, className: string) => {
  if (logo && typeof logo === "object" && "src" in logo && "width" in logo) {
    return (
      <Image
        src={logo}
        alt="Logo"
        className={className}
        width={120}
        height={40}
        priority
      />
    );
  }
  if (typeof logo === "function") {
    const LogoComponent = logo;
    return <LogoComponent className={className} />;
  }
  return null;
};

export function TeamSwitcher({
  teams,
  logoCollapsed,
}: {
  teams: {
    name: string;
    logo: LogoType;
    plan: string;
  }[];
  logoCollapsed?: LogoType;
}) {
  const { open } = useSidebar();
  const [activeTeam] = React.useState(teams[0]);
  if (!activeTeam) return null;
  const currentLogo = !open && logoCollapsed ? logoCollapsed : activeTeam.logo;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <div className="flex items-center justify-center w-full">
                {renderLogo(
                  currentLogo,
                  !open ? "h-8 w-8 object-contain" : "h-8 w-auto",
                )}
              </div>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
