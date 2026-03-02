import AuthLayoutComponent from "@/views/Auth/AuthLayoutComponent";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Login - MyJunuvo",
  description: "Login to your account",
};

export default async function LoginLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthLayoutComponent src="/images/bank-log.png">
      <div className="bg-primary flex items-center justify-center py-10 px-5">
        <div className="w-128.5">
          <Image
            src={"/images/bank-in-box.png"}
            alt="bank in box"
            width={171}
            height={55}
            priority
            className="mb-10 mx-auto"
          />
          {children}
        </div>
      </div>
    </AuthLayoutComponent>
  );
}
