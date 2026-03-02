"use client";
import Card from "../Card";
import Image from "next/image";

export function SupportCard({
  icon,
  title,
  detail,
  highlight,
}: {
  icon: string;
  title: string;
  detail: string;
  highlight: boolean;
}) {
  return (
    <div
      className={`p-5 rounded-xl ${highlight ? "bg-button-light!" : "bg-white"}`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center  mb-4 ${
          highlight
            ? "bg-white! border border-gray-100"
            : "bg-button-light! text-blue-500"
        }`}
      >
        <Image src={icon} alt={title} width={20} height={20} loading="eager" />
      </div>
      <div>
        <h4 className="font-semibold! text-sm mb-1 text-slate-800 leading-relaxed tracking-wider">
          {title}
        </h4>
        <p
          className={`text-sm tracking-wide ${highlight ? "text-slate-800" : "text-slate-500"}`}
        >
          {detail}
        </p>
      </div>
    </div>
  );
}

{
  /* <Card className="bg-button!">
  <div
    className={`w-10 h-10 rounded-full flex items-center justify-center bg-button-light mb-4 ${
      highlight ? "bg-white/30" : "bg-amber-50 text-blue-500"
    }`}
  >
    <Image src={icon} alt={title} width={20} height={20} loading="eager" />
  </div>
  
</Card>; */
}
