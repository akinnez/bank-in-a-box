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
import { useSessionStorage } from "@/hooks/use-session-storage";
import Card from "@/components/Card";
import Stepper from "@/components/Stepper";
import { useRouter } from "next/navigation";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useLocalStorage } from "@/hooks/use-local-storage";

type PinFormValues = {
  pin: string;
};

const PinSchema = z.object({
  pin: z.string().regex(/^\d{4}$/, "PIN must be exactly 4 digits."), // Enforce 4 digits
});

export default function CreatePinPage() {
  const router = useRouter();
  const { getPath } = useAppNavigation();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { pin: "" },
  });
  const { set } = useLocalStorage("create_pin", { pin: "" });

  const pin = watch("pin");

  const onSubmit = async (data: PinFormValues) => {
    set(data);
    router.push(getPath("createUserflows", "pin/verify"));
  };

  return (
    <div className="min-h-[calc(100vh-3rem)] flex justify-center">
      <div className="md:my-0">
        <Card className="max-w-md mx-auto!">
          <div className="mb-5 text-center  ">
            <h1 className="text-xl font-bold">Create your PIN</h1>
            <span className="text-xs text-gray-500 font-medium w-65.5 block mx-auto">
              Protect your account and transactions from unauthorized access.
            </span>
          </div>

          <div className="w-full mt-10">
            <Stepper currentStep={2} />
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-10">
            <div className="flex justify-center">
              <div>
                <InputOTP
                  maxLength={4}
                  value={pin}
                  onChange={(val) =>
                    setValue("pin", val, { shouldValidate: true })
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
                {errors.pin && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.pin.message}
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
        </Card>
      </div>
    </div>
  );
}
