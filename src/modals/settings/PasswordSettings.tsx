import { showNotify } from "@/lib/notification";
import dynamic from "next/dynamic";

const PasswordVerification = dynamic(
  () => import("@/features/dashboard/Passcode/PasswordVerification"),
  { ssr: true },
);
const SuccessComponentModal = dynamic(
  () => import("@/modals/SuccessComponentModal"),
  { ssr: true },
);

export default async function PasswordSettings(
  openModal: any,
  closeModal: any,
) {
  const { setPasswordValues } =
    await import("@/features/Settings/state/setting.state");

  const onSubmit = (data: { password: string }) => {
    setPasswordValues("currentPassword", data.password);
    closeModal();
    changePassword(openModal, closeModal);
  };

  openModal({
    size: "md",
    title: "Enter your current password",
    component: <PasswordVerification loading={false} onSubmit={onSubmit} />,
  });
}

async function changePassword(openModal: any, closeModal: any) {
  const { setPasswordValues } =
    await import("@/features/Settings/state/setting.state");
  const onSubmit = (data: { password: string }) => {
    setPasswordValues("newPassword", data.password);
    closeModal;
    confirmPassword(openModal, closeModal);
  };

  return openModal({
    size: "md",
    title: "Enter your new password",
    component: <PasswordVerification loading={false} onSubmit={onSubmit} />,
  });
}

async function confirmPassword(openModal: any, closeModal: any) {
  const { passwordState } =
    await import("@/features/Settings/state/setting.state");
  const { updatePasswordStore } =
    await import("@/stores/userAccount/userStore");

  const onSubmit = async (data: { password: string }) => {
    const newPin = passwordState.peek().newPassword === data.password;
    if (!newPin) {
      showNotify.error("Password not match");
    }
    try {
      const { message } = await updatePasswordStore.execute(
        passwordState.get(),
      );
      showNotify.success(message);
      closeModal;
      onSuccess(openModal, closeModal);
    } catch (error: any) {
      showNotify.error(error.message);
    }
  };
  return openModal({
    size: "md",
    title: "Enter your confirm password",
    component: <PasswordVerification loading={false} onSubmit={onSubmit} />,
  });
}

function onSuccess(openModal: any, closeModal: any) {
  return openModal({
    size: "md",
    component: (
      <SuccessComponentModal
        title="Password Change Successfully"
        description="You have successfully changed your password"
        onClose={closeModal}
        buttonText="Dismiss"
      />
    ),
  });
}
