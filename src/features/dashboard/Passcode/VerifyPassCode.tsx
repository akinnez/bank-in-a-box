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
import { createPass, passcode } from "@/stores/authStore";
import { showNotify } from "@/lib/notification";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { LoginMetaRes } from "@/types/auth";
import { useLocalStorage } from "@/hooks/use-local-storage";
import SuccessComponentModal from "@/modals/SuccessComponentModal";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useSignal } from "nabd";

const PasswordVerification = dynamic(
  () => import("@/features/dashboard/Passcode/PasswordVerification"),
);

type PinFormValues = {
  confirm_pin: string;
};

const PinSchema = z.object({
  confirm_pin: z
    .string()
    .regex(/^\d{6}$/, "Confirm PIN must be exactly 6 digits"),
});

export default function VerifyPassCode({ onClose }: { onClose: () => void }) {
  const { value, set } = useLocalStorage<LoginMetaRes | any>("login_data", {
    isPasscodeSet: false,
    isSetupPasscode: false,
  });
  const {
    appType,
    navigate: { dashboard },
  } = useAppNavigation();
  const loading = useSignal(createPass.isPending);
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { confirm_pin: "" },
  });
  const { openModal } = useModal();
  const confirm_pin = watch("confirm_pin");

  const handleOpenSuccess = () => {
    onClose();
    openModal({
      size: "md",
      component: (
        <SuccessComponentModal
          onClose={onClose}
          title="Passcode Created"
          description="You have successfully set your passcode"
          buttonText="Dismiss"
          href={dashboard(appType)}
        />
      ),
    });
  };

  const onSubmitPassword = async (data: any) => {
    passcode.update((value) => {
      return { ...value, ...data };
    });

    try {
      const payload = passcode.peek();
      await createPass.execute(payload);
      const data: LoginMetaRes = {
        ...value,
        isPasscodeSet: true,
        isSetupPasscode: true,
      };
      set(data);
      handleOpenSuccess();
    } catch (error: any) {
      showNotify.error(error.message);
    }
  };

  const handleOpen = () => {
    onClose();
    openModal({
      size: "md",
      title: `Re-enter Your Password"`,
      description: `Enter your password`,
      component: (
        <PasswordVerification onSubmit={onSubmitPassword} loading={loading} />
      ),
    });
  };

  const onSubmit = async (data: PinFormValues) => {
    const payload = passcode.peek();
    if (payload.passcode != data.confirm_pin) {
      return showNotify.error("Passcode do not match", "401");
    }
    handleOpen();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
      <div className="flex justify-center">
        <div>
          <InputOTP
            maxLength={6}
            value={confirm_pin}
            onChange={(val) =>
              setValue("confirm_pin", val, { shouldValidate: true })
            }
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
          {errors.confirm_pin && (
            <p className="text-red-500 text-xs mt-1">
              {errors.confirm_pin?.message}
            </p>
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
