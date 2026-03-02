"use client";
import Button from "@/components/Button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useModal } from "@/hooks/useModal";
import { showNotify } from "@/lib/notification";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { PinSchema } from "@/schema/auth";
import dynamic from "next/dynamic";
import { verifyEmail } from "@/stores/userAccount/userStore";
import { useSignal } from "nabd";
import { useState } from "react";
import AddBvnModal from "./BVNVerification";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { NINkycVerify, walletCreation } from "@/stores/onBoardingStore";

const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
);
type PinFormValues = {
  pin: string;
};

function OTPEmailVerify({
  setOpen,
  closeModal,
  tabs,
}: {
  setOpen: any;
  tabs: string;
  closeModal: any;
}) {
  const {
    appType,
    navigate: { dashboard },
  } = useAppNavigation();
  const { openModal } = useModal();
  const walletCreationData = useSignal(walletCreation);
  const [loading, setLoading] = useState(false);
  const { value, set } = useLocalStorage("login_data", {
    isEmailVerified: false,
  });
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { pin: "" },
  });

  const pin = watch("pin");
  const handleOpenBVN = () => {
    openModal({
      title: "BVN/NIN Verification",
      size: "md",
      component: <AddBvnModal />,
    });
  };

  const handleFlowSequential = () => {
    if (tabs === "email") {
      openModal({
        title: "Email Verification",
        component: (
          <SuccessComponentModal
            title="Email Verified"
            description="Thank you! Now you can proceed to add your BVN/NIN details."
            buttonText="Continue"
            onClose={handleOpenBVN} // This opens your Email modal state
          />
        ),
      });
    } else {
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
    }
  };

  const onSubmit = async (data: PinFormValues) => {
    const payload = { code: data.pin };
    setLoading(true);
    try {
      if (tabs == "email") {
        await verifyEmail.execute(payload);
        set({
          ...value,
          isEmailVerified: true,
        });
      } else {
        const ninVerify = {
          ...walletCreationData,
          code: data.pin,
        };
        await NINkycVerify.execute(ninVerify);
      }
      setLoading(false);
      handleFlowSequential();
    } catch (error: any) {
      showNotify.error(
        error?.message || "Failed to initiate phone verification",
      );
      setLoading(false);
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
        <div className="flex justify-center">
          <div>
            <InputOTP
              maxLength={6}
              value={pin}
              onChange={(val) => setValue("pin", val, { shouldValidate: true })}
            >
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot
                    key={i}
                    index={i}
                    className="h-14 w-14 mx-1 border border-gray-300 rounded-md"
                  />
                ))}
              </InputOTPGroup>
            </InputOTP>
            {errors.pin && (
              <p className="text-red-500 text-xs mt-1">{errors.pin.message}</p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          size="md"
          disabled={loading}
          loading={loading}
          className="w-full text-secondary mt-7 rounded-full!"
        >
          Proceed
        </Button>
      </form>
    </div>
  );
}

export default OTPEmailVerify;
