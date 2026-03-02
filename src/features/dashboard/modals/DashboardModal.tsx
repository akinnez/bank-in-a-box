import { appState, closeModal } from "@/appState/appState";
import { useSignal } from "nabd";
import dynamic from "next/dynamic";

const OnboardingModal = dynamic(
  () => import("@/components/Modal/OnboardingModal"),
  { ssr: true },
);
const VerifyEmailModal = dynamic(
  () => import("@/features/dashboard/components/EmailVerification"),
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

export default function DashboardModal() {
  const { activeModal } = useSignal(appState);
  return (
    <>
      {activeModal == "BVN/NIN" && (
        <OnboardingModal
          isOpen={activeModal == "BVN/NIN"}
          onClose={closeModal}
          size="md"
          title="BVN/NIN Verification"
        >
          <AddBvnModal />
        </OnboardingModal>
      )}
      {activeModal == "EMAIL" && (
        <OnboardingModal
          isOpen={activeModal == "EMAIL"}
          onClose={closeModal}
          size="md"
          title="Email Verification"
        >
          <VerifyEmailModal />
        </OnboardingModal>
      )}
      {activeModal == "ACCOUNTDETAILS" && (
        <OnboardingModal
          isOpen={activeModal == "ACCOUNTDETAILS"}
          onClose={closeModal}
          size="md"
          title="Transfer"
        >
          <TransferModal />
        </OnboardingModal>
      )}
    </>
  );
};
