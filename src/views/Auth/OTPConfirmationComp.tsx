"use client";
import { useForm } from "react-hook-form";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import Button from "@/components/Button";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { createAccountData } from "@/stores/authStore";

type PinFormValues = {
  pin: string;
};
const PinSchema = z.object({
  pin: z.string().regex(/^\d{6}$/, "PIN must be exactly 6 digits."),
});
export default function OTPConfirmationComp({
  closeModal,
  user,
}: {
  user: any;
  closeModal: any;
}) {
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { pin: "" },
  });
  const { getPath } = useAppNavigation();
  const { set } = useLocalStorage("user_data", createAccountData.peek());

  const router = useRouter();
  const pin = watch("pin");

  const onSubmit = async (data: PinFormValues) => {
    const payload = { ...user, code: data.pin };
    set(payload);
    router.push(getPath("createUserflows", "pin"));
    closeModal();
  };

  return (
    <div className="my-10 md:my-0">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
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
                  className="h-12 w-12  mx-1 md:mx-2 border border-gray-300 rounded-md text-xs "
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          {errors.pin && (
            <p className="text-red-500 text-xs mt-1">{errors.pin.message}</p>
          )}
        </div>

        <Button
          // loading={loading}
          // disabled={loading}
          type="submit"
          size="md"
          className="w-full text-secondary mt-10 rounded-full!"
        >
          Proceed
        </Button>
      </form>
    </div>
  );
}
