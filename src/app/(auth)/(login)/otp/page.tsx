"use client";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSessionStorage } from "@/hooks/use-session-storage";
import { Suspense, useState } from "react";
import { showNotify } from "@/lib/notification";
import OTPConfirmationComp from "@/views/Auth/OTPConfirmationComp";
import OTPViewPage from ".";

type PinFormValues = {
  pin: string;
};
const PinSchema = z.object({
  pin: z.string().regex(/^\d{5}$/, "PIN must be exactly 5 digits."),
});
export default function OTPPage() {
  const router = useRouter();
  const [load, setLoading] = useState(false);
  const { setSession, getFromSession } = useSessionStorage();

  const searchParams = useSearchParams();
  const params = searchParams.get("verify");

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<PinFormValues>({
    resolver: zodResolver(PinSchema),
    defaultValues: { pin: "" },
  });

  const onSubmit = async (data: PinFormValues) => {
    console.log(data);

    // const payload: CreateUser = {
    //   // ...dataFromSession,
    //   code: data.pin,
    // };
    // setSession("create_user", btoa(JSON.stringify(payload)));
  };

  const handleResendOTP = async () => {
    // const { email } = dataFromSession;
    // Resent OTP Logic goes here
    try {
      //   const { message } = await verifyEmail.execute(email);
      //   showNotify.success(message);
      return;
    } catch (error: any) {
      showNotify.error(error?.message || "Failed to resend OTP");
    }
  };

  return (
    <Suspense>
      <OTPViewPage />
    </Suspense>
  );
}
