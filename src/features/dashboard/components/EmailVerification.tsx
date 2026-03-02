"use client";

import Button from "@/components/Button";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import { useModal } from "@/hooks/useModal";
import { showNotify } from "@/lib/notification";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { handleOtpOpen } from "./Otpverify";
import { EmailSchema } from "@/schema/loginSchema";
import { verifyEmailInitiate } from "@/stores/userAccount/userStore";
import { useSignal } from "nabd";
import { useState } from "react";
import { closeModal } from "@/appState/appState";

type verifyType = {
  email: string;
};

function VerifyEmailModal() {
  const { openModal, closeModal: close } = useModal();
  const [email, setEmail] = useState("");

  const loading = useSignal(verifyEmailInitiate.isPending);

  const OtpVal = {
    tabs: "email",
    close,
    openModal,
    description: `6-digit OTP was shared to ${email}. Input here to continue`,
  };

  const form = useForm<verifyType>({
    resolver: zodResolver(EmailSchema),
    defaultValues: {
      email: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const onSubmit = async (data: verifyType) => {
    setEmail(data.email);
    try {
      await verifyEmailInitiate.execute(data);
      closeModal();
      handleOtpOpen(OtpVal);
    } catch (error: any) {
      showNotify.error(
        error?.message || "Failed to initiate email verification",
      );
    }
  };
  return (
    <div>
      {/* Header Text */}
      <div className="mb-8 mt-5">
        <p className="text-black font-semibold text-sm">
          Let&#39;s complete your KYC by verifying your email address.
        </p>
      </div>

      <div className="mt-5">
        <CustomForm form={form} successFunction={onSubmit}>
          <CustomInput
            control={control}
            name="email"
            label="Email Address"
            type="email"
            readOnly={loading}
            error={errors.email?.message as string}
            placeholder="Enter your email address"
          />
          <div className="mt-10">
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
    </div>
  );
}

export default VerifyEmailModal;
