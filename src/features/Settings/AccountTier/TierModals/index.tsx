import { useSignal } from "nabd";
import { closeModal, settingState } from "../../state/setting.state";
import dynamic from "next/dynamic";
import {
  accountTierOverview,
  buildingInfo,
  employmentinfo,
  incomesource,
  proofOfAddress,
  selfie,
  uploadZoneDocs,
} from "@/config/system-config/accountTiers";

// dynamic modals
const OnboardingModal = dynamic(
  () => import("@/components/Modal/OnboardingModal"),
  { ssr: true },
);
const AccountTiersContent = dynamic(
  () => import("@/features/Settings/AccountTier/AccountTierContent"),
  { ssr: true },
);
const UpgradeChecklist = dynamic(
  () => import("@/features/Settings/AccountTier/UpgradeCheckList"),
  { ssr: true },
);
const SelfieCapture = dynamic(
  () => import("@/features/Settings/AccountTier/SelfieCapture"),
  { ssr: true },
);
const IncomeForm = dynamic(
  () => import("@/features/Settings/AccountTier/IncomeForm"),
  { ssr: true },
);
const EmploymentForm = dynamic(
  () => import("@/features/Settings/AccountTier/EmploymentForm"),
  { ssr: true },
);
const ProofOfAddressForm = dynamic(
  () => import("@/features/Settings/AccountTier/ProofOfAddress"),
  { ssr: true },
);
const BuildingInfo = dynamic(
  () => import("@/features/Settings/AccountTier/BuildingInfo"),
  { ssr: true },
);
const UploadZone = dynamic(
  () => import("@/features/Settings/AccountTier/UploadZone"),
  { ssr: true },
);
export const TierModal = () => {
  const { activeModal } = useSignal(settingState);
  return (
    <>
      {activeModal == "OVERVIEW" && (
        <OnboardingModal
          isOpen={activeModal == "OVERVIEW"}
          onClose={closeModal}
          size="md"
          title={accountTierOverview.title}
          description={accountTierOverview.description}
        >
          <AccountTiersContent accountTierOverview={accountTierOverview} />
        </OnboardingModal>
      )}
      {activeModal == "UPGRADE_CHECKLIST" && (
        <OnboardingModal
          isOpen={activeModal == "UPGRADE_CHECKLIST"}
          onClose={closeModal}
          size="md"
          title={accountTierOverview.title}
          description={accountTierOverview.description}
        >
          <UpgradeChecklist />
        </OnboardingModal>
      )}
      {activeModal == "SELFIE" && (
        <OnboardingModal
          isOpen={activeModal == "SELFIE"}
          onClose={closeModal}
          size="md"
          title={selfie.title}
          description={selfie.description}
        >
          <SelfieCapture selfie={selfie} />
        </OnboardingModal>
      )}
      {activeModal == "EMPLOYMENT" && (
        <OnboardingModal
          isOpen={activeModal == "EMPLOYMENT"}
          onClose={closeModal}
          size="md"
          title={employmentinfo.title}
        >
          <EmploymentForm
            fields={employmentinfo.fields}
            cta={employmentinfo.ctaLabel}
          />
        </OnboardingModal>
      )}
      {activeModal == "INCOME" && (
        <OnboardingModal
          isOpen={activeModal == "INCOME"}
          onClose={closeModal}
          size="md"
          title={incomesource.title}
        >
          <IncomeForm
            fields={incomesource.fields}
            cta={incomesource.ctaLabel}
          />
        </OnboardingModal>
      )}
      {activeModal == "ADDRESSPROVE" && (
        <OnboardingModal
          isOpen={activeModal == "ADDRESSPROVE"}
          onClose={closeModal}
          size="md"
          title={proofOfAddress.title}
        >
          <ProofOfAddressForm
            fields={proofOfAddress.fields}
            cta={proofOfAddress.ctaLabel}
            showCancel={proofOfAddress.showCancel}
          />
        </OnboardingModal>
      )}
      {activeModal == "BUILDINGINFO" && (
        <OnboardingModal
          isOpen={activeModal == "BUILDINGINFO"}
          onClose={closeModal}
          size="md"
          title={buildingInfo.title}
        >
          <BuildingInfo
            fields={buildingInfo.fields}
            cta={buildingInfo.ctaLabel}
            showCancel={buildingInfo.showCancel}
          />
        </OnboardingModal>
      )}
      {activeModal == "TIER3UPLOAD" && (
        <OnboardingModal
          isOpen={activeModal == "TIER3UPLOAD"}
          onClose={closeModal}
          size="md"
          title={uploadZoneDocs.title}
        >
          <UploadZone />
        </OnboardingModal>
      )}
    </>
  );
};
