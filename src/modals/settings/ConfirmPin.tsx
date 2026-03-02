import dynamic from "next/dynamic";

const TransactionPin = dynamic(
  () => import("@/modals/transactions/TransactionPin"),
  { ssr: true },
);
const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
  { ssr: true },
);

export async function handlePinSettings(openModal: any, closeModal: any) {
  const { setPinValues } =
    await import("@/features/Settings/state/setting.state");

  const pinSubmit = (data: { pin: string }) => {
    setPinValues("currentPin", data.pin);
    closeModal();
    changePin(openModal, closeModal);
  };

  return openModal({
    title: "Enter Current Transaction Pin",
    size: "md",
    component: <TransactionPin onSubmit={pinSubmit} />,
  });
}

async function changePin(openModal: any, closeModal: any) {
  const { setPinValues } =
    await import("@/features/Settings/state/setting.state");
  const onSubmit = (data: { pin: string }) => {
    setPinValues("newPin", data.pin);
    closeModal;
    confirmPin(openModal, closeModal);
  };

  return openModal({
    title: "Enter New Transaction Pin",
    size: "md",
    component: <TransactionPin onSubmit={onSubmit} />,
  });
}

async function confirmPin(openModal: any, closeModal: any) {
  const { pinState } = await import("@/features/Settings/state/setting.state");
  const { showNotify } = await import("@/lib/notification");
  const { updatePinStore } = await import("@/stores/userAccount/userStore");

  const onSubmit = async (data: { pin: string }) => {
    const newPin = pinState.peek().newPin === data.pin;
    if (!newPin) {
      showNotify.error("Pins do not match");
    }
    try {
      const { message } = await updatePinStore.execute(pinState.get());
      showNotify.success(message);
      closeModal;
      openSuccess(openModal, closeModal);
    } catch (error: any) {
      showNotify.error(error.message);
    }
  };
  return openModal({
    title: "Confirm New Transaction Pin",
    size: "md",
    component: <TransactionPin onSubmit={onSubmit} />,
  });
}

function openSuccess(openModal: any, closeModal: any) {
  return openModal({
    size: "md",
    component: (
      <SuccessComponentModal
        title="PIN Changed Successfully"
        description="Congratulations, your pin have been successfully changed"
        buttonText="Dismiss"
        onClose={closeModal}
      />
    ),
  });
}
