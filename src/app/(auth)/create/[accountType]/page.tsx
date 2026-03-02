"use client";
import Button from "@/components/Button";
import Card from "@/components/Card";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import Stepper from "@/components/Stepper";
import { useModal } from "@/hooks/useModal";
import { signupPersonalSchema } from "@/schema/auth";
import { verifyPhone } from "@/stores/authStore";

import { CreateUser } from "@/types/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignal } from "nabd";
import dynamic from "next/dynamic";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface createType extends Omit<
  CreateUser,
  "code" | "userType" | "transactionPin"
> {
  phone: string;
}
const DynamicModal = dynamic(() => import("@/views/Auth/OTPConfirmationComp"), {
  ssr: false,
});
function CreateProfile() {
  const [accept, setAccept] = useState(false);
  const { closeModal, openModal } = useModal();
  const loading = useSignal(verifyPhone.isPending);

  const openModalVerify = (phone: string, user: any) => {
    openModal({
      title: " Account Verification",
      description: (
        <span className="text-xs text-gray-500 font-medium">
          A 6-digit OTP was shared to{" "}
          <span className="text-secondary">{phone}</span>. Input here to
          continue
        </span>
      ),
      size: "md",
      component: <DynamicModal closeModal={closeModal} user={user} />,
    });
  };
  const form = useForm<createType>({
    resolver: zodResolver(signupPersonalSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      password: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const handleProceed = async (val: createType) => {
    const { formatPhoneNumber } = await import("@/lib/format-phone");
    const { showNotify } = await import("@/lib/notification");

    const { phone, ...data } = val;
    const userData: Omit<createType, "phone"> = {
      ...data,
      ...(val.referralCode && { referralCode: val.referralCode }),
    };

    try {
      await verifyPhone.execute(formatPhoneNumber(phone));
      openModalVerify(formatPhoneNumber(phone), userData);
    } catch (error: any) {
      showNotify.error(
        error.message || "Failed to verify email. Please try again.",
      );
    }
  };

  return (
    <Card>
      <div className="text-center my-5">
        <h1 className="text-3xl font-bold">Profile yourself</h1>
        <span className="text-gray-400 text-sm">
          Let&#39;s get started with your details
        </span>
      </div>

      <div>
        <Stepper currentStep={1} />
      </div>
      <div className="flex flex-col gap-4">
        <CustomForm form={form} successFunction={handleProceed}>
          <div className="grid grid-cols-2 gap-5">
            <CustomInput
              control={control}
              name="firstName"
              label="First Name"
              error={errors.firstName?.message as string}
              placeholder="Enter your first name"
              className="rounded-md"
            />
            <CustomInput
              control={control}
              name="lastName"
              label="Last Name"
              error={errors.lastName?.message as string}
              placeholder="Enter your last name"
              className=" rounded-md"
            />
          </div>
          <CustomInput
            control={control}
            name="phone"
            label="Phone Number"
            error={errors.phone?.message as string}
            placeholder="Enter your phone Number"
            className=" rounded-md"
            maxLength={11}
          />
          <div>
            <CustomInput
              label="Password"
              type="password"
              name="password"
              control={control}
              placeholder="Enter your password"
              error={errors.password?.message as string}
            />
            <span className="text-xs text-gray-600 block">
              Password must be at least 8 characters long and contain at least
              one uppercase letter, one lowercase letter, one number, and one
              special character (@, #, !, $)
            </span>
          </div>

          <CustomInput
            label="Referral Code"
            name="referralCode"
            control={control}
            placeholder="Enter referral code"
            error={errors.referralCode?.message as string}
          />
          <div className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              onClick={(e: any) => setAccept(e.target["checked"])}
            />
            <span className="text-gray-600">
              By clicking Continue, you agree to our{" "}
              <span className="text-[#E20F00]">terms</span> and{" "}
              <span className="text-[#E20F00]">conditions</span>
            </span>
          </div>
          <Button disabled={!accept} className="w-full mt-5" loading={loading}>
            Continue
          </Button>
        </CustomForm>
      </div>
    </Card>
  );
}

export default CreateProfile;
