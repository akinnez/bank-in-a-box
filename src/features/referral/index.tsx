"use client";
import { useState, useEffect } from "react";
import { Copy, Check } from "lucide-react";
import { showNotify } from "@/lib/notification";
import Title from "@/components/Title";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { formattedAmount } from "@/lib/currency-formatter";
import { referral, referralDetailsList, currentPage, pageLimit } from "./store";
import { invalidate, useSignal } from "nabd";

const Referral = () => {
  const referralDetail = useSignal(referral)
  const referralDetailList = useSignal(referralDetailsList.data)
  const [copied, setCopied] = useState(false);
  const [page, setPage] = useState<string >('1');
  const [limit, setLimit] = useState<string >('10');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralDetail?.referralCode);
      setCopied(true);
      showNotify.success("Copied to Clipboard");
      // Reset the "Copied" state after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      //   showNotify.error("Something went wrong");
      console.error("Failed to copy text: ", err);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: "Join me on this App!",
      text: `Use my referral code ${referralDetail?.referralCode} to get a mystery box!`,
      url: window.location.href, // Or your specific invite link
    };

    if (navigator.share && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // If user cancels or share fails, we don't need to do anything
        console.log("Share dismissed");
      }
    } else {
      // Fallback for Desktop/Unsupported browsers
      handleCopy();
    }
  };
  

  useEffect(()=> {
   currentPage.set(page);
    pageLimit.set(limit);

    invalidate("referral_list");  
  },[page, limit])

  return (
    <div className="min-h-screen ">
      <Title
        title="Get a mystery box worth up to 2000 in naira"
        desc="Invite a friend and you will receive a mystery box"
      />
      <main className="max-w-6xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left Section: Invitation */}
        <div className="lg:col-span-3 flex flex-col items-center pt-8">
          <div className="w-full max-w-md flex flex-col items-center">
            <Link
              href={""}
              className="text-blue-600! font-bold mb-6 w-full text-start text-xs"
            >
              View your earnings
            </Link>

            {/* Mystery Box Illustration Placeholder */}
            <Image
              src={"/images/referral.png"}
              alt="referral"
              width={190}
              height={158}
              loading="lazy"
            />

            <div className="w-full space-y-4">
              <p className="text-xs font-semibold text-gray-500">Refer via</p>

              {/* Code Input */}
              <div
                className="flex items-center justify-between bg-gray-50 p-4 rounded-xl border border-gray-100"
                onClick={handleCopy}
              >
                <span className="text-gray-400 text-xs">Code</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold tracking-wide">
                    {referralDetail?.referralCode}
                  </span>
                  <div className="flex items-center justify-center w-6 h-6">
                    {copied ? (
                      <Check
                        size={18}
                        className="text-emerald-500 animate-in zoom-in"
                      />
                    ) : (
                      <Copy
                        size={18}
                        className="text-emerald-600 group-hover:scale-110 transition-transform"
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <Button
                className="w-full rounded-full! transition-colors"
                onClick={handleShare}
              >
                {copied ? (
                  <>
                    {" "}
                    <Check size={20} /> Copied!{" "}
                  </>
                ) : (
                  "Share code"
                )}
              </Button>

              <Button className="w-full bg-transparent! rounded-full! text-[#121212]! border border-gray-400  transition-colors">
                View your earnings
              </Button>
            </div>
          </div>
        </div>

        {/* Right Section: Sidebar Earnings */}
        <div className="bg-transparent pl-5 border-l border-gray-200 col-span-2">
          <h3 className="text-2xl font-bold mb-1">My Earnings</h3>
          <p className="text-sm text-gray-500 mb-6">
            See the breakdown of your earnings here
          </p>

          {/* Earnings Card */}
          <Card className="text-center">
            <div className="inline-flex p-3 bg-orange-50 rounded-xl text-orange-400 mb-4">
              <Image
                src={"/icons/tvchart.svg"}
                alt="chart"
                width={20}
                height={20}
              />
            </div>
            <p className="text-xs  text-gray-800 mb-2">Total Earnings</p>
            <p className="text-3xl font-bold text-[#3858EA]">
              {formattedAmount("NGN", referralDetail?.totalEarnings)}
            </p>
          </Card>

          {/* Referrals List */}
          <div className="space-y-6 mt-5">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              My Referrals
            </h4>
            <div className="space-y-4">
              {
                referralDetailList?.records.length == 0 &&
                <p className="text-xs font-bold text-center text-gray-900">No Available Referrals</p>
              }
              {referralDetailList?.records.length != 0 && referralDetailList?.records?.map((item:any, index:number) => (
                <div key={index} className="flex flex-col">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-gray-700">
                      {item.referee.email}
                    </span>
                    <span className="font-bold text-gray-900">
                      {item.bonus}
                    </span>
                  </div>
                  <div className="mt-2 border-b border-dashed border-gray-200 w-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Referral;
