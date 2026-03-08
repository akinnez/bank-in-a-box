
import { useSignal } from "nabd";
import dynamic from "next/dynamic";
import { billState, closeModal } from "../state/bill.state";
import { airtime, bettings, cableTv, data as dataFile, electricity } from "@/config/system-config/bills";
import SummaryModals from "./summary";
import { useState } from "react";

const OnboardingModal = dynamic(
  () => import("@/components/Modal/OnboardingModal"),
  { ssr: true },
);
const Airtime = dynamic(
  () => import("@/features/bills/airtime/components/Airtime"),
  { ssr: true },
);
const Data = dynamic(
  () => import("@/features/bills/data/components"),
  { ssr: true },
);
const Electricity = dynamic(
  () => import("@/features/bills/electricity"),
  { ssr: true },
);
const CableTV = dynamic(
  () => import("@/features/bills/cabletv"),
  { ssr: true },
);
const Bettings = dynamic(
  () => import("@/features/bills/bettings"),
  { ssr: true },
);
const TransferModal = dynamic(
  () => import("@/features/dashboard/components/TransferModal"),
  { ssr: true },
);
const SendMoney = dynamic(
  () => import("@/features/transfer"),
  { ssr: true },
);

export const BillsModal = () => {
  const { activeModal } = useSignal(billState);
  const [transferTab, setTransferTab] = useState(null)
        const {desc, title,...data} = airtime;
        const {desc:description, title:label} = dataFile
        

  return (
    <>
      {activeModal == "airtime" && 
       (
          <OnboardingModal
          isOpen={activeModal == "airtime"}
          onClose={closeModal}
          size="md"
          title={title}
          description={desc}
        >
         
          <Airtime airtime={data} />
        </OnboardingModal>
        )
       }
     
      {activeModal == "data" && (
        <OnboardingModal
          isOpen={activeModal == "data"}
          onClose={closeModal}
          size="md"
          title={label}
           description={description}
        >
          <Data />
        </OnboardingModal>
      )}
      {activeModal == "electricity" && (
        <OnboardingModal
          isOpen={activeModal == "electricity"}
          onClose={closeModal}
          size="md"
          title={electricity.title}
          description={electricity.desc}
        >
          <Electricity />
        </OnboardingModal>
      )}
      {activeModal == "cableTv" && (
        <OnboardingModal
          isOpen={activeModal == "cableTv"}
          onClose={closeModal}
          size="md"
          title={cableTv.title}
          description={cableTv.desc}
        >
          <CableTV />
        </OnboardingModal>
      )}
      {activeModal == "betting" && (
        <OnboardingModal
          isOpen={activeModal == "betting"}
          onClose={closeModal}
          size="md"
          title={bettings.title}
          description={bettings.desc}
        >
          <Bettings />
        </OnboardingModal>
      )}
      {activeModal == "gift" && (
        <OnboardingModal
          isOpen={activeModal == "gift"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}

      {activeModal == "giftcard" && (
        <OnboardingModal
          isOpen={activeModal == "giftcard"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
      {activeModal == "flight" && (
        <OnboardingModal
          isOpen={activeModal == "flight"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
      {activeModal == "redeemGift" && (
        <OnboardingModal
          isOpen={activeModal == "redeemGift"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
      {activeModal == "codalmCard" && (
        <OnboardingModal
          isOpen={activeModal == "codalmCard"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
          {activeModal == "codalmCard" && (
        <OnboardingModal
          isOpen={activeModal == "codalmCard"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
          {activeModal == "codalmCard" && (
        <OnboardingModal
          isOpen={activeModal == "codalmCard"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
          {activeModal == "sendMoney" && (
        <OnboardingModal
          isOpen={activeModal == "sendMoney"}
          onClose={closeModal}
          size="md"
          title={!transferTab ? `Send Money` : `Send ${transferTab}`}
          description="Send money to any account as desired"
        >
          <SendMoney setTransferTab={setTransferTab} />
        </OnboardingModal>
      )}
          {activeModal == "summary" && (
        <OnboardingModal
          isOpen={activeModal == "summary"}
          onClose={closeModal}
          size="md"
          title="Summary"
        >
          <SummaryModals />
        </OnboardingModal>
      )}
    </>
  );
};
