"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, User } from "lucide-react";
// import { cn } from "@/lib/utils"; // shadcn utility
import { MENU_ITEMS } from "@/lib/menu-data";
import type { MenuItem } from "@/types/menu";
import Image from "next/image";
// import { AccordionComponent } from "../Accordion";
import clsx from "clsx";
import { useSignal } from "nabd";
import { user } from "@/stores/userAccount/userStore";
import { useAppNavigation } from "@/hooks/use-app-navigation";

// import { user } from "@/stores/userStore";
// import { useSignal } from "nabd";

export const NavItem = ({
  item,
  isActive,
}: {
  item: MenuItem;
  isActive: boolean;
}) => {
  const Icon = item.icon;

  // Renders the main link/button for an item
  const renderItemContent = () => (
    <div
      className={clsx(
        "flex items-center space-x-3 p-2 rounded-lg transition-colors text-gray-500",
        isActive
          ? "text-gray-900"
          : "hover:bg-button-light hover:text-secondary", // Highlighting the active link
      )}
    >
      <Icon
        className={clsx("h-5 w-5", isActive ? "text-button" : "text-gray-500")}
      />
      <span className="flex-1 text-sm! font-medium!">{item.label}</span>
    </div>
  );

  // If it's a regular link (or coming soon)
  if (item.href) {
    return (
      <Link href={item.href} className="block">
        {renderItemContent()}
      </Link>
    );
  }

  // For non-clickable items like 'Coming Soon' if no href
  return <div className="cursor-default">{renderItemContent()}</div>;
};

export function SidebarMain() {
  // Simple state to manage which collapsible menu is open.
  const { appType } = useAppNavigation();
  const [openParent, setOpenParent] = useState<string | null>("dashboard");
  const data = useSignal<User>(user);

  const handleParentToggle = (itemId: string) => {
    setOpenParent(openParent === itemId ? null : itemId);
  };

  return (
    <aside className="h-screen bg-primary text-white flex flex-col p-4 shadow-xl">
      <div className="flex items-center h-16 mb-4">
        <Image
          src={"/images/bank-core.png"}
          alt="Auth Background"
          width={113}
          height={80}
          priority
          className=""
        />
      </div>
      {/* </div> */}

      <nav className="flex-1 space-y-1 overflow-y-auto">
        {MENU_ITEMS(appType).map((item) => (
          <div key={item.id} onClick={() => handleParentToggle(item.id)}>
            <NavItem item={item} isActive={item.id === openParent} />
          </div>
        ))}
      </nav>

      {/* --- User Profile Section --- */}
      <div className="mt-auto pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between  rounded-lg cursor-pointer">
          <div className="flex items-center space-x-3 gap-x-5">
            <div className="rounded-full h-10 w-10 bg-button-light! flex justify-center items-center">
              {data?.photo ? (
                <Image
                  src={data?.photo || ""}
                  alt="profile"
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              ) : (
                <User size={24} className="text-secondary" />
              )}
            </div>
            <div>
              <p className="font-semibold text-xs capitalize text-secondary">
                {data?.firstName} {data?.lastName}
              </p>
              <p className="text-[10px]  text-secondary break-all">
                {data?.email}
              </p>
            </div>
          </div>
          <LogOut className="h-5 w-5 text-secondary" />
        </div>
      </div>
    </aside>
  );
}
