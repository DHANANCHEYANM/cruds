"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";


// TYPES FOR SIDEBAR ITEMS

type NavItem = {
  title: string;
  url: string;
  icon: LucideIcon;

  // Used to open menu by default
  isActive?: boolean;

  // Sub menu items
  items?: {
    title: string;
    url: string;
  }[];
};


interface NavMainProps {
  items: NavItem[];
}


// MAIN SIDEBAR NAVIGATION COMPONENT

export function NavMain({ items }: NavMainProps) {

  return (

    <SidebarGroup>

      <SidebarMenu>

        {items.map((item) => {

          // CHECK SUB MENU EXISTS
          const hasSubItems =
            item.items && item.items.length > 0;


          // =========================
          // MENU WITH SUB ITEMS
          // =========================

          return hasSubItems ? (

            <Collapsible
              key={item.title}
              asChild
              defaultOpen={item.isActive}
              className="group/collapsible"
            >

              <SidebarMenuItem>

                {/* MAIN MENU BUTTON */}

                <CollapsibleTrigger asChild>

                  <SidebarMenuButton tooltip={item.title}>

                    {/* ICON */}
                    <item.icon />

                    {/* TITLE */}
                    <span>{item.title}</span>

                    {/* ARROW ICON */}
                    <ChevronRight
                      className="
                        ml-auto
                        transition-transform
                        duration-200
                        group-data-[state=open]/collapsible:rotate-90
                      "
                    />

                  </SidebarMenuButton>

                </CollapsibleTrigger>


                {/* SUB MENU ITEMS */}

                <CollapsibleContent>

                  <SidebarMenuSub>

                    {item.items?.map((subItem) => (

                      <SidebarMenuSubItem key={subItem.title}>

                        <SidebarMenuSubButton asChild>

                          <a href={subItem.url}>

                            <span>{subItem.title}</span>

                          </a>

                        </SidebarMenuSubButton>

                      </SidebarMenuSubItem>

                    ))}

                  </SidebarMenuSub>

                </CollapsibleContent>

              </SidebarMenuItem>

            </Collapsible>

          ) : (

            // =========================
            // SIMPLE MENU WITHOUT SUBMENU
            // =========================

            <SidebarMenuItem key={item.title}>

              <SidebarMenuButton
                asChild
                tooltip={item.title}
              >

                <a href={item.url}>

                  {/* ICON */}
                  <item.icon />

                  {/* MENU TITLE */}
                  <span>{item.title}</span>

                </a>

              </SidebarMenuButton>

            </SidebarMenuItem>

          );
        })}

      </SidebarMenu>

    </SidebarGroup>
  );
}