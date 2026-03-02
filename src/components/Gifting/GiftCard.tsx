"use client";

import { formattedAmount } from "@/lib/currency-formatter";
import { Copy, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import Card from "../Card";

export type Gift = {
  id: string;
  amount: number;
  expiresAt: string;
  active: boolean;
};

type Props = {
  gift: Gift;
};

function formatTime(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));

  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  return `${h.toString().padStart(2, "0")}:${m
    .toString()
    .padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export default function GiftCard({ gift }: Props) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [expired, setExpired] = useState(false);

  // Countdown logic
  useEffect(() => {
    const expiry = new Date(gift.expiresAt).getTime();

    const update = () => {
      const diff = expiry - Date.now();

      if (diff <= 0) {
        setExpired(true);
        setTimeLeft(0);
        return;
      }

      setTimeLeft(diff);
    };

    update(); // run immediately

    const interval = setInterval(update, 1000);

    return () => clearInterval(interval);
  }, [gift.expiresAt]);

  const copyToken = async () => {
    await navigator.clipboard.writeText(gift.id);
  };

  return (
    <Card className="shadow-sm! ">
      {/* Top */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-medium text-gray-500">
          Time remaining: {formatTime(timeLeft)}
        </p>

        {!expired ? (
          <span className="rounded-full bg-green-100 px-3 py-1 text-[10px] font-medium text-green-700">
            Active
          </span>
        ) : (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
            Expired
          </span>
        )}
      </div>

      {/* Token + Share */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="font-medium text-xs mb-1 text-gray-900">{gift.id}</p>
          <span className="inline-block rounded-full bg-yellow-100 px-4 py-1 text-[10px] font-semibold text-yellow-700">
            {formattedAmount("NGN", gift.amount)}
          </span>
        </div>
        <button className="rounded-full bg-yellow-100 p-3 hover:scale-105 transition">
          <Share2 size={16} className="text-yellow-700" />
        </button>
      </div>

      {/* Amount */}

      {/* Actions */}
      <div className="flex items-center justify-between gap-4 mt-5">
        <button
          onClick={copyToken}
          className="flex items-center gap-2 text-[10px] text-gray-600 hover:text-black"
        >
          <Copy size={16} />
          Copy Token
        </button>

        <button className="flex-1 rounded-lg border border-gray-300 py-2 text-[10px] hover:bg-secondary hover:text-button-light">
          Cancel Gift
        </button>
      </div>
    </Card>
  );
}
