"use client";

import { useState } from "react";
import { openModal, selectCard } from "@/features/cards/store/card.store";
import Title from "@/components/Title";
import Button from "@/components/Button";
import config from "@/config/system-config/card.config.json";
import Image from "next/image";
import clsx from "clsx";
import CardsModals from "@/features/cards/components/CardsModal";

export default function CardsPage() {
  const [currentTab, setTab] = useState("virtual");

  return (
    <div className="">
      <Title title={config.title} desc={config.desc} />
      <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
        <div className="flex gap-2 w-fit">
          {config.tabList.map((tab, i) => (
            <Button
              key={tab.value}
              className={`px-4! py-2! rounded-full! text-sm font-semibold capitalize flex! justify-center! items-center!  ${
                tab.value === currentTab
                  ? "bg-[#fdf6e9]! text-secondary! shadow-sm!"
                  : "text-gray-500! bg-[#F3F3F3]!"
              }`}
              onClick={() => setTab(tab.value)}
              icon={
                <span className="material-symbols-outlined">{tab.icon}</span>
              }
            >
              {tab.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="min-h-[100vh-5rem] flex justify-center items-center">
        <div className="w-full max-w-sm">
          <div
            className={clsx(
              "rounded-xl shadow",
              currentTab == "virtual" ? "bg-virtual-card" : "bg-physical-card",
            )}
          >
            <Image
              src={config.demoCardDetails.imgUrl}
              alt="card-design"
              width={361}
              height={218}
              loading="eager"
            />
          </div>
          <div className="space-y-3 text-center mt-5">
            <p className="font-bold text-xl">{config.demoCardDetails.label}</p>
            <span className="block text-xs text-gray-500">
              {config.demoCardDetails.desc}
            </span>
            <Button
              className="rounded-full! w-full"
              onClick={() => {
                selectCard(currentTab == "virtual" ? "virtual" : "physical");
                openModal(
                  currentTab == "virtual" ? "createVirtual" : "createPhysical",
                );
              }}
            >
              {currentTab == "virtual"
                ? config.demoCardDetails.cta.virtual
                : config.demoCardDetails.cta.physical}
            </Button>
          </div>
        </div>
      </div>
      <CardsModals />
    </div>
  );
}
