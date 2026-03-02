import { ActionCard } from "@/components/Settings/ActionCard";
import { handlePinSettings } from "@/modals/settings/ConfirmPin";
import { useModal } from "@/hooks/useModal";
import { Key, Lock } from "lucide-react";
import PasswordSettings from "@/modals/settings/PasswordSettings";

export default function SecurityTab() {
  const { closeModal, openModal } = useModal();

  return (
    <div className="flex flex-wrap gap-4">
      <ActionCard
        icon={<Key className="text-secondary!" />}
        title="Change Password"
        handleClick={() => PasswordSettings(openModal, closeModal)}
      />
      <ActionCard
        icon={<Lock className="text-secondary!" />}
        title="Update PIN"
        handleClick={() => handlePinSettings(openModal, closeModal)}
      />
    </div>
  );
}
