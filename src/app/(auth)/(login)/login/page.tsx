"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomForm from "@/components/CustomForm";
import CustomInput from "@/components/CustomInput";
import Button from "@/components/Button";
import Link from "next/link";
import { showNotify } from "@/lib/notification";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useState } from "react";
import {
  loginWithEmailSchema,
  loginWithPhoneSchema,
} from "@/schema/loginSchema";
import Card from "@/components/Card";
import { useAppNavigation } from "@/hooks/use-app-navigation";
import { useRouter } from "next/navigation";
import Tab from "@/components/Tab";
import { loginUser } from "@/stores/authStore";
import { invalidate } from "nabd";
import { formatPhoneNumber } from "@/lib/format-phone";

const tabList: Option[] = [
  {
    label: "Phone Number",
    value: "phone",
  },
  {
    label: "Email Address",
    value: "email",
  },
];
function Login() {
  const [tab, setTab] = useState("phone");
  const [loading, setLoading] = useState(false);
  const { set } = useLocalStorage("login_data", {});
  const { set: setToken } = useLocalStorage("token", "");
  const {
    navigate: { dashboard },
  } = useAppNavigation();

  const router = useRouter();
  const form = useForm<any>({
    resolver: zodResolver(
      tab == "email" ? loginWithEmailSchema : loginWithPhoneSchema,
    ),
    defaultValues: {
      password: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const handleLogin = async (payload: any) => {
    if (payload?.phone) {
      payload.phone = formatPhoneNumber(payload?.phone);
    }

    setLoading(true)

    try {
      const { message, data } = await loginUser.execute(payload);
      const {
        accessToken,
        meta: { userType, ...datas },
      } = data;
      set(datas);
      setToken(accessToken);
      invalidate('user')
      showNotify.success(message)
      router.push(dashboard(userType.toLowerCase() as userType));
    } catch (error: any) {
      showNotify.error(error.message || "An error occurred during login.");
      setLoading(false)
    }
  };

  return (
    <>
      <Card className="mx-auto p-8 rounded-2xl">
        <div className="text-center">
          <h1 className="text-xl font-bold text-tertiary">Welcome back</h1>
          <span className="leading-6 text-gray-500 text-xs">
            Login with your details
          </span>
        </div>

        <div className="my-5">
          <Tab tabs={tabList} currentTab={tab} onTabChange={(e) => setTab(e)} />
        </div>
        <div className="mt-10">
          <CustomForm form={form} successFunction={handleLogin}>
            {tab == "phone" && (
              <CustomInput
                control={control}
                name="phone"
                label="Phone Number"
                type="phone"
                error={errors.phone?.message as any}
                placeholder="Enter your phone number"
                className="border border-gray-500 bg-white! rounded-md"
                maxLength={11}
              />
            )}
            {tab == "email" && (
              <CustomInput
                control={control}
                name="email"
                label="Email Address"
                type="email"
                error={errors.email?.message as any}
                placeholder="Enter your email address"
                className="border border-gray-500 bg-white! rounded-md"
              />
            )}
            <CustomInput
              control={control}
              label="Password"
              name="password"
              type="password"
              error={errors.password?.message as string}
              placeholder="Enter your password"
              className="border border-gray-500 bg-white! rounded-md"
            />
            <div className="flex justify-end my-5">
              <Link
                href={"/forgot-password"}
                className="text-xs text-[#3858EA]! font-semibold"
              >
                Forgot Password?
              </Link>
            </div>
            <div>
              <Button
                className="w-full rounded-full! text-secondary! "
                disabled={loading}
                variant={"primary"}
                loading={loading}
              >
                Login
              </Button>
            </div>
          </CustomForm>
        </div>
      </Card>
      <div className="mt-10 text-center bg-secondary p-5 rounded-full text-sm text-white/90 max-w-66.25 w-full mx-auto">
        Don't have an account?{" "}
        <Link href={"/create"} className="text-button!">
          Sign Up
        </Link>
      </div>
    </>
  );
}

export default Login;
