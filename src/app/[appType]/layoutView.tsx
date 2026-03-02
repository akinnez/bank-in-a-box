"use client";
import { SidebarMain } from "@/components/Sidebar-main";
import TopNav from "@/components/TopNav";
import { BillsModal } from "@/features/bills/modals/BillsModal";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useModal } from "@/hooks/useModal";
import { getUser } from "@/stores/userAccount/userStore";
import dynamic from "next/dynamic";
import { cache, useEffect } from "react";

const NoWalletModal = dynamic(
  () => import("@/features/dashboard/components/NoWalletFound"),
  { ssr: false },
);
const InitializePasscode = dynamic(
  () => import("@/features/dashboard/Passcode/InitializePassCode"),
  { ssr: false },
);
export default function LayoutView({
  children,
}: {
  children: React.ReactNode;
}) {
  const { closeModal, openModal } = useModal();
  const { value } = useLocalStorage<any>("login_data", {
    isPasscodeSet: true,
    isSetupPasscode: true,
    isStaticAccountCreated: true,
  });
  const handleOpen = () => {
    openModal({
      size: "md",
      title: "Enable Passcode",
      description:
        "For easy experience, proceed to set up your passcode as desired",
      component: <InitializePasscode onClose={closeModal} />,
    });
  };

  const handleOpenWallet = () => {
    openModal({
      size: "md",
      title: "Wallet Creation Notification",
      component: <NoWalletModal onClose={closeModal} />,
    });
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      cache(() => getUser.refetch());
    }
  }, []);

  useEffect(() => {
    // 1. Priority: Check Passcode
    if (!value.isPasscodeSet) {
      handleOpen();
    } else if (!value.isStaticAccountCreated) {
      handleOpenWallet();
    }
  }, [value.isPasscodeSet, value.isStaticAccountCreated]);

  return (
    <>
      <div className="grid grid-cols-6 min-h-screen">
        <aside className="col-span-1 sticky top-0 h-screen bg-primary">
          <SidebarMain />
        </aside>
        <main className="col-span-5 bg-primary">
          <TopNav />
          <div className="p-4">{children}</div>
        </main>
      </div>
      <BillsModal />
    </>
  );
}
