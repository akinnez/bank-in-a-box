"use client";
import { useForm } from "react-hook-form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Button from "@/components/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { showNotify } from "@/lib/notification";
import { useSignal } from "nabd";
import Card from "@/components/Card";
import Stepper from "@/components/Stepper";
import { useRouter } from "next/navigation";
import {
  create,
  createAccountData,
  createTransactionPin,
} from "@/stores/authStore";
import { useEffect, useMemo, useState } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { CreateUser } from "@/types/auth";

type PinFormValues = {
  confirm_pin: string;
};

const PinSchema = z.object({
  confirm_pin: z
    .string()
    .regex(/^\d{4}$/, "Confirm PIN must be exactly 4 digits."),
});

export default function VerifyPinPage() {
  const router = useRouter();
  const loading = useSignal(create.isPending);

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { confirm_pin: "" },
  });
  const { value: decryptpin, remove } = useLocalStorage("create_pin", {
    pin: "",
  });
  const { value: user, remove: removeUser } = useLocalStorage(
    "user_data",
    createAccountData.peek(),
  );

  const confirm_pin = watch("confirm_pin");

  const onSubmit = async (data: PinFormValues) => {
    if (decryptpin.pin != data.confirm_pin) {
      return showNotify.error("PINs do not match");
    }
    const payload: CreateUser = { ...user, transactionPin: data.confirm_pin };
    try {
      await create.execute(payload);
      remove();
      removeUser();
      router.push("/create/success");
    } catch (error: any) {
      showNotify.success(error.message);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] flex justify-center">
      <div className="md:my-0">
        <Card className="max-w-md mx-auto!">
          <div className="mb-5 text-center  ">
            <h1 className="text-xl font-bold">Reconfirm your PIN</h1>
            <span className="text-xs text-gray-500 font-medium w-65.5 block mx-auto">
              Protect your account and transactions from unauthorized access.
            </span>
          </div>

          <div className="w-full mt-10">
            <Stepper currentStep={3} />
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
            <div className="flex justify-center">
              <div>
                <InputOTP
                  maxLength={4}
                  value={confirm_pin}
                  onChange={(val) =>
                    setValue("confirm_pin", val, { shouldValidate: true })
                  }
                >
                  <InputOTPGroup>
                    {[0, 1, 2, 3].map((i) => (
                      <InputOTPSlot
                        key={i}
                        index={i}
                        className="h-14 w-14 mx-4 border border-gray-300 rounded-md"
                      />
                    ))}
                  </InputOTPGroup>
                </InputOTP>
                {errors.confirm_pin && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.confirm_pin.message}
                  </p>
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
        </Card>
      </div>
    </div>
  );
}
