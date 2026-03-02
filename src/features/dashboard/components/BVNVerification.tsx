"use client";

import Button from "@/components/Button";
import { useForm } from "react-hook-form";
import CustomForm from "@/components/CustomForm";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomInput from "@/components/CustomInput";
import {
  kycBvnVerifySchema,
  kycNinVerifySchema,
} from "@/features/dashboard/schema/onboarding";
import {
  identityVerify,
  kycVerify,
  setWalletCreationData,
} from "@/stores/onBoardingStore";
import { useModal } from "@/hooks/useModal";
import { AxiosError } from "axios";
import Tab from "@/components/Tab";
import { useState } from "react";

import { useSignal } from "nabd";
import { user } from "@/stores/userAccount/userStore";
import { IIdentityVerify } from "@/types/auth";
import dynamic from "next/dynamic";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { handleOtpOpen } from "./Otpverify";

const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
  { ssr: false },
);

type tabType = "bvn" | "nin";

const tabList: Option[] = [
  {
    label: "BVN",
    value: "bvn",
  },
  {
    label: "NIN",
    value: "nin",
  },
];

export default function AddBvnModal() {
  const [tab, setTab] = useState<tabType>("bvn");
  const { openModal, closeModal: close } = useModal();
  const { firstName } = useSignal<User>(user);
  const [loading, setLoading] = useState(false);
  const {
    appType,
    navigate: { dashboard },
  } = useAppNavigation();
  const { value: valueFromLocal, set } = useLocalStorage<any>("login_data", {});

  const OtpVal = {
    tabs: "nin",
    openModal,
    close,
    description:
      "A 6-digit OTP was shared to the phone number associated with your NIN, input here to continue",
  };

  const form = useForm<any>({
    resolver: zodResolver(
      tab == "nin" ? kycNinVerifySchema : kycBvnVerifySchema,
    ),

    defaultValues: { dateOfBirth: "", phone: "" },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const setOnboardingTab = (e: tabType) => {
    setTab(e);
  };
  const handleSuccessOpen = () => {
    openModal({
      title: "Verification Completed",
      component: (
        <SuccessComponentModal
          title="Wallet Created Successfully"
          description="All good! You can proceed to your dashboard"
          buttonText="Go to dashboard"
          href={dashboard(appType)}
        />
      ),
    });
  };
  const onSubmit = async (data: any) => {
    setLoading(true);

    const payload: IIdentityVerify = { identityType: tab.toUpperCase() as any };

    const { formatPhoneNumber } = await import("@/lib/format-phone");
    const { showNotify } = await import("@/lib/notification");

    try {
      if (tab != "nin") {
        const walletFormData = {
          ...data,
          phone: formatPhoneNumber(data.phone),
          bvn: data.bvn,
        };
        await kycVerify.execute(walletFormData);
        set({
          ...valueFromLocal,
          isStaticAccountCreated: true,
          staticAccountSetupStatus: "ACTIVE",
        });
        setLoading(false);
        return handleSuccessOpen();
      }
      const { data: value } = await identityVerify.execute({
        ...payload,
        nin: data.nin,
      });

      const walletFormData = {
        ...data,
        phone: formatPhoneNumber(data.phone),
        ...value,
      };
      setWalletCreationData(walletFormData);
      setLoading(false);
      return handleOtpOpen(OtpVal);
    } catch (error: AxiosError | any) {
      showNotify.error(error.message);
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        <div className="mb-8 mt-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Hi {firstName}
          </h2>
          <p className="text-gray-600 text-xs mt-2 font-semibold">
            Let&#39;s get your KYC done by providing your bank verification
            number (BVN) or National Identification Number (NIN)
          </p>
        </div>

        <Tab
          tabs={tabList}
          currentTab={tab}
          onTabChange={(e) => setOnboardingTab(e as tabType)}
        />

        <CustomForm
          form={form}
          successFunction={onSubmit}
          className="space-y-6"
        >
          {tab == "bvn" && (
            <CustomInput
              control={control}
              name="bvn"
              label="Bank Verification Number"
              placeholder="Enter your BVN"
              type="text"
              maxLength={11}
              readOnly={loading}
              error={errors.bvn?.message as string}
            />
          )}
          {tab == "nin" && (
            <CustomInput
              control={control}
              name="nin"
              label="National Identification Number"
              placeholder="Enter your NIN"
              type="text"
              maxLength={11}
              readOnly={loading}
              error={errors.nin?.message as string}
            />
          )}
          <div>
            <CustomInput
              control={control}
              name="phone"
              label="Phone Number"
              placeholder="Enter your phone number"
              type="text"
              maxLength={11}
              readOnly={loading}
              error={errors.phone?.message as string}
            />
            <div className="flex items-center text-xs gap-1 mt-1">
              <p className=" text-red-500">**</p>
              <p className="text-gray-400">
                This must be the phone number attached to your BVN
              </p>
            </div>
          </div>
          <div>
            <CustomInput
              control={control}
              name="dateOfBirth"
              label="Date of Birth"
              readOnly={loading}
              placeholder="DD/MM/YY"
              type="date"
              error={errors.dateOfBirth?.message as string}
            />

            <div className="flex items-center text-xs gap-1 mt-1">
              <p className=" text-red-500">**</p>
              <p className="text-gray-400">
                Your date of birth as used on your bvn
              </p>
            </div>
          </div>

          <div className="pt-7">
            <Button
              className="w-full rounded-full! col-span-2"
              disabled={loading}
              loading={loading}
            >
              {loading ? "Submitting..." : "Continue"}
            </Button>
          </div>
        </CustomForm>
      </div>
    </>
  );
}
