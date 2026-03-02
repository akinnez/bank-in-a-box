"use client";
import Button from "@/components/Button";
import Image from "next/image";

interface SuccessModalProps {
  children?: React.ReactNode;
  title: string;
  description: string;
  buttonText?: string;
  href?: string;
  withLogo?: boolean;
  onClose?: () => void;
}

export default function SuccessComponentModal({
  title,
  description,
  buttonText = "Continue",
  href,
  withLogo,
  onClose,
  children,
}: SuccessModalProps) {
  const Content = (
    <div>
      {withLogo && (
        <Image
          src={"/images/bank-in-box.png"}
          alt="bank in box"
          width={171}
          height={55}
          priority
          className="mb-10 mx-auto"
        />
      )}

      <div className="text-center space-y-2 p-4">
        <Image
          src={"/images/success.gif"}
          alt="gif"
          width={149}
          height={149}
          loading="eager"
          className="mx-auto"
        />
        <h3 className="text-2xl font-bold text-[#1E1E1E]">{title}</h3>
        <p className="text-gray-700 text-sm">{description}</p>

        {children}

        <div className="pt-4">
          {href ? (
            <a href={href} className="w-full">
              <Button size="md" className="w-full rounded-full!">
                {buttonText}
              </Button>
            </a>
          ) : (
            <Button
              size="md"
              className="w-full rounded-full!"
              onClick={onClose}
            >
              {buttonText}
            </Button>
          )}
        </div>
      </div>
    </div>
  );

  return Content;
}
