"use client";

import * as React from "react";

import { NavMain } from "@/components/contact/nav-main";

import { NavUser } from "@/components/contact/nav-user";

import { TeamSwitcher } from "@/components/contact/team-switcher";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

import LogoIcon from "@/public/logo.jpeg";

import {
  NAV_CONFIG,
  type AppRole,
} from "@/lib/nav-configs";


// LOGO INFO
const logo = {

  name: "Contact Manager",

  logo: LogoIcon,

  plan: "CRM System",
};


// TYPES
interface AppSidebarProps
  extends React.ComponentProps<typeof Sidebar> {

  role: AppRole;
}


// COMPONENT
export function AppSidebar({

  role,
  ...props

}: AppSidebarProps) {

  // NAVIGATION ITEMS
  const navItems =
    NAV_CONFIG[role] ?? [];


  return (


    <Sidebar
      collapsible="icon"
      className="
    bg-black
    text-white
    border-r
    border-zinc-800
    min-h-screen
  "
      {...props}
    >
      {/* HEADER */}
      <SidebarHeader>

        <TeamSwitcher
          teams={[logo]}
        />

      </SidebarHeader>


      {/* NAVIGATION */}
      <SidebarContent className="bg-black text-white">

        <NavMain
          items={navItems}
        />

      </SidebarContent >


      {/* USER */}
      <SidebarFooter>

        <NavUser />

      </SidebarFooter>


      {/* COLLAPSE */}
      <SidebarRail />

    </Sidebar>
  );
}