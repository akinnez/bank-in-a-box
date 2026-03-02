import Button from "@/components/Button";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";

const PassCode = dynamic(
  () => import("@/features/dashboard/Passcode/SetPassCode"),
);

export default function InitializePasscode({
  onClose,
}: {
  onClose: () => void;
}) {
  const { openModal } = useModal();

  const handleOpen = () => {
    onClose();
    openModal({
      size: "md",
      title: `Enter Your New Passcode"`,
      description: `Enter a 6-digit code you won't forget`,
      component: <PassCode onClose={onClose} />,
    });
  };
  return (
    <>
      <div className="flex justify-center w-full">
        <Image
          src={"/images/smart-lock.png"}
          alt="lock"
          width={184}
          height={155}
          loading="eager"
        />
      </div>
      <div className="flex justify-between mt-10">
        <Button
          onClick={onClose}
          className=" rounded-full! bg-transparent! border border-gray-200 text-gray-700!"
        >
          I'll do this later
        </Button>
        <Button className=" rounded-full!" onClick={handleOpen}>
          Set Up Your Passcode
        </Button>
      </div>
    </>
  );
}
