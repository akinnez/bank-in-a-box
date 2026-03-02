import Image from "next/image";

export default function AuthLayoutComponent({
  children,
  src,
}: {
  children: React.ReactNode;
  src?: string;
}) {
  return (
    <div className="grid grid-cols-2 items-center justify-center bg-primary">
      <div className="flex items-center justify-center p-10">
        <Image
          src={src || "/images/bank-log.png"}
          alt="Login Image"
          width={602}
          height={943}
          priority
          className="rounded-[50px]"
        />
      </div>
      <div>{children}</div>
    </div>
  );
}
