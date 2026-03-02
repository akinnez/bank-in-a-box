"use client";
import { Calendar, Eye, Plus, Info, EyeOff, ArrowUpRight } from "lucide-react";
import BillAction, { BillActionType } from "@/components/BillCard";
import TransactionItem from "@/components/TransactionItem";
import { useState } from "react";
import Button from "@/components/Button";
import { formattedAmount } from "@/lib/currency-formatter";
import Image from "next/image";
import { useModal } from "@/hooks/useModal";
import AccountDetailsModal from "@/features/dashboard/AccountDetailsModal";
import { openModal as open } from "@/appState/appState";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import Link from "next/link";
import { useSignal } from "nabd";
import { user } from "@/stores/userAccount/userStore";

import { useLocalStorage } from "@/hooks/use-local-storage";
import { useRouter } from "next/navigation";
import { BillsList } from "../utils/bills-data";

export default function Dashboard() {
  const [currentTab, setTab] = useState("overview");
  const [showBalance, setshowBalance] = useState(true);
  const [isTransferModal, setTransferModal] = useState(false);
  const { value } = useLocalStorage<any>("login_data", {});

  const { openModal, closeModal } = useModal();
  const data = useSignal<User>(user);
  const {
    appType,
    navigate: { transactions, settings },
  } = useAppNavigation();
  const router = useRouter();
  const handleOpenAddMoney = () => {
    openModal({
      title: "Add Money",
      description: "Make a transfer to your account details below",
      size: "md",
      component: <AccountDetailsModal closeModal={closeModal} />,
    });
  };

  function openModalCheck() {
    if (!value.isEmailVerified) {
      return open("EMAIL");
    } else if (!value.isStaticAccountCreated) {
      open("BVN/NIN");
    } else {
      router.push(settings(appType));
    }
  }

  return (
    <>
      <div className="min-h-screen  font-sans text-slate-900">

        {/* Top Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Balance Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <p className="text-black font-semibold mb-4 text-sm">Balance</p>

            <div className="border-t border-gray-200 pt-10">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-2xl font-bold text-black">
                  {showBalance ? formattedAmount("NGN", 0) : "*****"}
                </h2>
                {showBalance ? (
                  <EyeOff
                    size={20}
                    className="text-black cursor-pointer"
                    onClick={() => setshowBalance(!showBalance)}
                  />
                ) : (
                  <Eye
                    size={20}
                    className="text-black cursor-pointer"
                    onClick={() => setshowBalance(!showBalance)}
                  />
                )}
              </div>
              <div className="flex gap-3 mb-4">
                <Button
                  className="flex-1 bg-[#E6EDFF]! text-indigo-600! rounded-full! py-2! flex items-center justify-center gap-2 font-medium! text-[10px]!"
                  onClick={handleOpenAddMoney}
                >
                  <Plus size={16} /> Add Money
                </Button>
                <Button
                  className="flex-1 bg-[#fdf6e9]! text-secondary py-2! rounded-full! flex items-center justify-center gap-2 font-medium! text-[10px]!"
                  onClick={() => open("ACCOUNTDETAILS")}
                >
                  <ArrowUpRight size={16} className="-rotate-45" /> Send Money
                </Button>
              </div>
              <Link href={transactions(appType)} className={`w-full`}>
                <Button className="w-full py-3 mt-4 bg-gray-100! hover:bg-gray-100! rounded-full! text-black! font-medium! text-xs!">
                  View Transaction History
                </Button>
              </Link>
            </div>
          </div>

          {/* Overdraft Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 text-center">
            <p className="text-left text-black font-semibold text-sm mb-5">
              Overdraft Balance
            </p>
            <div className="border-t border-gray-200 pt-10">
              <div className="py-4">
                <span className="text-4xl mb-2 block">🤔</span>
                <p className="text-xs text-gray-500 font-medium px-4 leading-relaxed">
                  Do you know that you can run on extra funds when your funds is
                  low. Extra cash looks good on you
                </p>
              </div>
              <Button className="w-full mt-4 py-3 bg-gray-100 hover:bg-gray-100! rounded-full! text-black! font-medium! text-xs!">
                Check Eligibility
              </Button>
            </div>
          </div>

          {/* Upgrade Card */}
          <div className="bg-[#0a1b2d] p-8 rounded-3xl text-white text-center flex flex-col justify-between">
            <div className="flex justify-center mb-4">
              <div className="flex justify-center p-2 bg-white rounded-full">
                <div className="bg-yellow-200 p-2 rounded-full">
                  <Info className="text-[#0a1b2d]" size={24} />
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4 opacity-90">
              Your account has a{" "}
              {formattedAmount(
                "NGN",
                data?.accountTier?.dailyTransactionLimit || 0,
              )}{" "}
              daily limit and a{" "}
              {formattedAmount(
                "NGN",
                data?.accountTier?.singleTransactionLimit || 0,
              )}{" "}
              limit per transaction. Upgrade to enjoy more
            </p>

            <Button
              className="w-full  bg-white text-slate-900 rounded-full! text-xs!"
              onClick={openModalCheck}
            >
              {!value.isStaticAccountCreated
                ? "Complete Wallet Creation"
                : "Upgrade Account"}
            </Button>
          </div>
        </div>

        {/* Pay Bills Section */}
        <section className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8">
          <h3 className="text-black font-semibold mb-3 text-sm">Pay Bills</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 space-y-5 border-t border-gray-200 pt-10">
            {BillsList.map((bill:BillActionType) => (
              <BillAction
                color={bill.color}
                title={bill.title}
                desc={bill.desc}
                btnText={bill.btnText}
                btnClass={bill.btnClass}
                modalType={bill.modalType}
                key={bill.id}
              />
            ))}
          </div>
        </section>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 bg-white p-6 rounded-3xl shadow-sm">
            <h3 className="text-black font-semibold mb-3 text-sm">
              Recent Transactions
            </h3>
            <div className="space-y-4 border-t border-gray-200 pt-10">
              <TransactionItem
                name="Balogun Gabriel"
                date="Sept 2, 2025"
                amount="₦100,000.00"
              />
              <TransactionItem
                name="MTN VTU Top up"
                date="Sept 2, 2025"
                amount="₦5,000.00"
              />
            </div>
          </div>

          <div className="md:col-span-1 bg-[#5A0257] rounded-xl p-8 text-white flex flex-col items-center justify-center text-center">
            {/* Card Image Placeholder */}
            <div className="w-full aspect-video  bg-[#1f2153] rounded-xl mb-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-4 left-4 font-mono text-xs">
                <Image
                  src={"/images/cardLogoMark.png"}
                  alt="codalm"
                  width={19.59122085571289}
                  height={21.580955505371094}
                  loading="eager"
                />
              </div>
              <div className="absolute bottom-6 left-4 font-mono text-sm ">
                <div className="flex justify-between">
                  <div className="flex items-end">sssssssssss</div>
                  <div className="relative left-8 top-5 bg-[url('/images/codalmLogoMark.svg')] bg-no-repeat h-34 w-50 flex justify-center items-end">
                    <Image
                      src={"/images/Verve.png"}
                      alt="verve"
                      width={34.16514587402344}
                      height={12.357606887817383}
                      loading="eager"
                      className="mb-5"
                    />
                  </div>
                </div>
              </div>
            </div>
            <h4 className="font-bold mb-2">Get your codalm card today!</h4>
            <p className="text-xs opacity-75">
              Start transacting, paying your bills online
            </p>
          </div>

          <div className="md:col-span-1 bg-white p-6 rounded-3xl shadow-sm ">
            <h3 className="text-black font-semibold mb-4 text-sm">
              Notification
            </h3>
            <div className="border-t border-gray-200 pt-10 text-center">
              <div className="py-8 ">
                <div className="flex justify-center mb-4">
                  <Image
                    src={"/images/landPhone.svg"}
                    alt="phone"
                    width={99.40312194824219}
                    height={89.28889465332031}
                    loading="lazy"
                  />
                </div>
                <p className="text-gray-400 text-sm">No new notifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
