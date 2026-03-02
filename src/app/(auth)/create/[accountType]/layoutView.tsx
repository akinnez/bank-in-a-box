"use client";
import BackButton from "@/components/BackButton";
import AuthLayoutComponent from "@/views/Auth/AuthLayoutComponent";
import Image from "next/image";
import Link from "next/link";

export default function LayoutView({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthLayoutComponent src="/images/bank-reg.png">
      <div className="py-10 px-5">
        <div className="flex justify-between items-center">
          <BackButton />
          <div className=" text-center bg-secondary py-2 px-5 rounded-full text-sm text-white/90">
            Already a member?{" "}
            <Link href={"/login"} className="text-button!">
              Login
            </Link>
          </div>
        </div>
        <div className="">
          <div className="w-128.5 mt-20">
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
      </div>
    </AuthLayoutComponent>
  );
}
