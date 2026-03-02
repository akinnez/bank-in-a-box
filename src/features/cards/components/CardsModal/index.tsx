import OnboardingModal from "@/components/Modal/OnboardingModal";
import { cardsState, closeModal } from "@/features/cards/store/card.store";
import CreateVirtualCardModal from "@/features/cards/components/CreateVirtualCardModal";
import CreatePhysicalCardModal from "@/features/cards/components/CreatePhysicalCardModal";
import { physical, virtual } from "@/config/system-config/card.config.json";
import { useSignal } from "nabd";
import NewCardModals from "./NewCardModal";

export default function CardsModals() {
  const { activeModal, tab } = useSignal(cardsState);
  const { creation: createVirtual } = virtual;
  const { creation: createPhysical } = physical;

  return (
    <>
      {activeModal === "createVirtual" && (
        <OnboardingModal
          title={createVirtual.title}
          size="md"
          description={createVirtual.desc}
          isOpen={activeModal === "createVirtual"}
          onClose={closeModal}
        >
          <CreateVirtualCardModal
            nairaCta={createVirtual.naira.cta}
            dollarCta={createVirtual.dollar.cta}
          />
        </OnboardingModal>
      )}

      {activeModal === "createPhysical" && (
        <OnboardingModal
          title={createPhysical.title}
          size="md"
          description={createPhysical.desc}
          isOpen={activeModal === "createPhysical"}
          onClose={closeModal}
        >
          <CreatePhysicalCardModal nairaCta={createPhysical.naira.cta} />
        </OnboardingModal>
      )}
      <NewCardModals tab={tab as any} />
    </>
  );
}
