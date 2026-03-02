import OnboardingModal from "@/components/Modal/OnboardingModal";
import { cardsState, closeModal } from "@/features/cards/store/card.store";
import { physical, virtual } from "@/config/system-config/card.config.json";
import { useSignal } from "nabd";
import NewCard from "../../NewCard";

export default function NewCardModals({ tab }: { tab: "naira" | "dollar" }) {
  const { activeModal, selectedCardId } = useSignal(cardsState);
  const { creation: createVirtual } = virtual;
  const { creation: createPhysical } = physical;

  const title = () => {
    const {
      naira: {
        new_card: { title: virtualNairaTitle },
      },
      dollar,
    } = createVirtual;

    const {
      naira: {
        new_card: { title: physicalTitle },
      },
    } = createPhysical;
    return tab == "naira" && selectedCardId == "virtual"
      ? virtualNairaTitle
      : tab == "naira" && selectedCardId == "physical"
        ? physicalTitle
        : dollar.new_card.title;
  };
  const desc = () => {
    const {
      naira: {
        new_card: { desc: virtualNairadesc },
      },
      dollar,
    } = createVirtual;

    const {
      naira: {
        new_card: { desc: physicaldesc },
      },
    } = createPhysical;
    return tab == "naira" && selectedCardId == "virtual"
      ? virtualNairadesc
      : tab == "naira" && selectedCardId == "physical"
        ? physicaldesc
        : dollar.new_card.desc;
  };

  return (
    <>
      {activeModal === "newCard" && (
        <OnboardingModal
          title={title()}
          size="md"
          description={desc()}
          isOpen={activeModal === "newCard"}
          onClose={closeModal}
        >
          <NewCard type={tab} />
        </OnboardingModal>
      )}
    </>
  );
}
