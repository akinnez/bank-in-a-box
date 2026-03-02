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
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { passcode } from "@/stores/authStore";

const VerifyPassCode = dynamic(
  () => import("@/features/dashboard/Passcode/VerifyPassCode"),
);

type PinFormValues = {
  pin: string;
};

const PinSchema = z.object({
  pin: z.string().regex(/^\d{6}$/, "PIN must be exactly 6 digits."), // Enforce 4 digits
});

export default function SetPassCode({ onClose }: { onClose: () => void }) {
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { pin: "" },
  });
  const { openModal } = useModal();

  const pin = watch("pin");

  const handleOpen = () => {
    onClose();
    openModal({
      size: "md",
      title: `Re-enter Your New Passcode"`,
      description: `Enter a 6-digit code you won't forget`,
      component: <VerifyPassCode onClose={onClose} />,
    });
  };

  const onSubmit = async (data: PinFormValues) => {
    passcode.update((value) => {
      return { ...value, passcode: data.pin };
    });
    handleOpen();
  };

  return (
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
        className="w-full text-secondary mt-7 rounded-full!"
      >
        Proceed
      </Button>
    </form>
  );
}
