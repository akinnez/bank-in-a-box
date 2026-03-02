
import { useSignal } from "nabd";
import dynamic from "next/dynamic";
import { billState, closeModal } from "../state/bill.state";
import { airtime, data as dataFile } from "@/config/system-config/bills";
import SummaryModals from "./summary";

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
const TransferModal = dynamic(
  () => import("@/features/dashboard/components/TransferModal"),
  { ssr: true },
);
const AddBvnModal = dynamic(
  () => import("@/features/dashboard/components/BVNVerification"),
  { ssr: true },
);

export const BillsModal = () => {
  const { activeModal } = useSignal(billState);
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
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
      {activeModal == "cableTv" && (
        <OnboardingModal
          isOpen={activeModal == "cableTv"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
      {activeModal == "betting" && (
        <OnboardingModal
          isOpen={activeModal == "betting"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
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
