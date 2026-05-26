import {
  LayoutDashboard,
  Users,
} from "lucide-react";


// ROLE TYPE

export type AppRole =
  | "admin"
  | "user"
  | "vendor";

// ROLE HOME PAGE

export const ROLE_HOME: Record<AppRole, string> = {
  admin: "/app/crud",
  user: "/dashboard",
   vendor: "/vendor",
};


// NAVIGATION CONFIG

export const NAV_CONFIG = {

  // ADMIN MENU

  admin: [

    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      title: "Contacts",
      url: "/cruds",
      icon: Users,

      // items: [
      //   {
      //     title: "All Contacts",
      //     url: "/cruds",
      //   },

      //   {
      //     title: "Add Contact",
      //     url: "/cruds/create",
      //   },
      // ],
    },
  ],


  // USER MENU

  user: [

    {
      title: "Dashboard",
      url: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      title: "Contacts",
      url: "/cruds",
      icon: Users,
    },
  ],

};