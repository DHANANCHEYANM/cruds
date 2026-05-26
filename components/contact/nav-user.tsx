"use client";

import { useEffect, useState }
  from "react";

import {
  ChevronsUpDown,
  LogOut,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import {
  useSession,
  signOut,
} from "@/lib/auth-client";


// =========================
// USER TYPE
// =========================

type User = {

  name: string;

  avatar: string;
};


// =========================
// COMPONENT
// =========================

export function NavUser() {

  // SIDEBAR
  const { isMobile } =
    useSidebar();

  // SESSION
  const { data: session } =
    useSession();

  // USER DATA
  const [user, setUser] =
    useState<User>({
      name: "",
      avatar: "",
    });


  // =========================
  // LOAD SESSION
  // =========================

  useEffect(() => {

    if (session?.user) {

      setUser({

        name:
          session.user.name ||
          "User",

        avatar:
          session.user.image ||
          "/avatars/default-user.jpg",
      });
    }

  }, [session]);


  // =========================
  // LOGOUT
  // =========================

  const handleLogout =
    async () => {

      await signOut();

      window.location.href =
        "/login";
    };


  return (

    <SidebarMenu>

      <SidebarMenuItem>

        <DropdownMenu>


          {/* USER BUTTON */}

          <DropdownMenuTrigger asChild>

            <SidebarMenuButton

              size="lg"

              className="
                bg-black
                text-white
                border
                border-zinc-800
                hover:bg-zinc-900
                data-[state=open]:bg-zinc-900
                data-[state=open]:text-white
              "
            >


              {/* AVATAR */}

              <Avatar className="h-8 w-8 rounded-lg">

                <AvatarImage
                  src={user.avatar}
                  alt={user.name}
                />

                <AvatarFallback
                  className="
                    rounded-lg
                    bg-zinc-800
                    text-white
                  "
                >

                  {user.name?.charAt(0)}

                </AvatarFallback>

              </Avatar>


              {/* USER NAME */}

              <div className="grid flex-1 text-left text-sm leading-tight">

                <span className="truncate font-semibold text-white">

                  {user.name}

                </span>


                <span className="truncate text-xs text-zinc-400">

                  {session?.user?.email}

                </span>
              </div>


              {/* ICON */}

              <ChevronsUpDown className="ml-auto size-4 text-white" />

            </SidebarMenuButton>

          </DropdownMenuTrigger>


          {/* DROPDOWN */}

          <DropdownMenuContent

            className="
              bg-black
              text-white
              border
              border-zinc-800
              w-[--radix-dropdown-menu-trigger-width]
              min-w-56
              rounded-lg
            "

            side={
              isMobile
                ? "bottom"
                : "right"
            }

            align="end"

            sideOffset={4}
          >


            {/* LOGOUT */}

            <DropdownMenuItem

              onClick={handleLogout}

              className="
                cursor-pointer
                hover:bg-zinc-900
                focus:bg-zinc-900
                text-white
              "
            >

              <LogOut className="mr-2 h-4 w-4" />

              Log out

            </DropdownMenuItem>

          </DropdownMenuContent>

        </DropdownMenu>

      </SidebarMenuItem>

    </SidebarMenu>
  );
}