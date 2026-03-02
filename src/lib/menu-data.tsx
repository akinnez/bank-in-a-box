// lib/menu-data.ts
import { MenuItem } from "@/types/menu";
import {
  Diversity,
  Receipt,
  Team_Dashboard,
  Volunteer_Activism,
} from "./icons";
import { CreditCard, Gift, Settings } from "lucide-react";

export const MENU_ITEMS = (appType: string) => {
  const MENU_ITEM: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Team_Dashboard,
      href: `/${appType}/dashboard`,
    },
    {
      id: "bills",
      label: "Pay Bills",
      icon: Receipt,
      href: `/${appType}/bills`,
    },
    {
      id: "cards",
      label: "Cards",
      icon: CreditCard,
      href: `/${appType}/card`,
    },
    { id: "gift", label: "Gift", icon: Gift, href: `/${appType}/gift` },
    {
      id: "cashback",
      label: "Cashbacks",
      icon: Volunteer_Activism,
      href: `/${appType}/cashback`,
    },
    {
      id: "referral",
      label: "Referral",
      icon: Diversity,
      href: `/${appType}/referral`,
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      href: `/${appType}/settings`,
    },
  ];

  return MENU_ITEM;
};
