import Card from "@/components/Card";
import Input from "@/components/Input";
import { ActionCard } from "@/components/Settings/ActionCard";
import { Groups } from "@/lib/icons";
import { deleteUser, user } from "@/stores/userAccount/userStore";
import { Trash2 } from "lucide-react";
import { useSignal } from "nabd";
import { useModal } from "@/hooks/useModal";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { openModal as open } from "@/features/Settings/state/setting.state";
import { useLocalStorage } from "@/hooks/use-local-storage";

const PasswordVerification = dynamic(
  () => import("@/features/dashboard/Passcode/PasswordVerification"),
  { ssr: true },
);
export default function PersonalInfoTab() {
  const {
    firstName,
    lastName,
    email,
    phone,
    accountTier: { type },
  } = useSignal<User>(user);
  const loading = useSignal(deleteUser.isPending);
  const { openModal, closeModal } = useModal();
  const { value } = useLocalStorage("tierImage", {
    isImageSet: false,
    imgUrl: "",
  });
  const router = useRouter();

  const onSubmit = async (data: { password: string }) => {
    const { showNotify } = await import("@/lib/notification");
    try {
      const { message } = await deleteUser.execute(data);
      localStorage.clear();
      showNotify.success(message);
      router.push("/login");
      closeModal();
    } catch (error: any) {
      showNotify.security(error.message as string);
    }
  };

  const handleClick = () => {
    openModal({
      size: "md",
      title: `Delete Account Confirmation`,
      description: `Are you sure you want to Delete this account? Enter your password to confirm`,
      component: <PasswordVerification onSubmit={onSubmit} loading={loading} />,
    });
  };

  return (
    <div className="space-y-7">
      <Card className="grid grid-cols-2 gap-6 p-6 border border-gray-100 rounded-xl bg-gray-50/30">
        <Input label="First name" value={firstName || ""} readOnly />
        <Input label="Last name" value={lastName || ""} readOnly />
        <Input label="Email Address" value={email || ""} readOnly />
        <Input label="Phone Number" value={phone || ""} readOnly />
      </Card>

      <section>
        <h3 className="text-xl font-bold mb-1">Account Information</h3>
        <p className="text-slate-500 text-sm mb-6">
          Invite a friend and you will receive a mystery box
        </p>
        <div className="flex flex-wrap gap-4">
          <ActionCard
            icon={<Groups className="text-secondary!" />}
            title={type}
            subtitle="Upgrade account"
            accent="blue"
            handleClick={() => {
              !value.isImageSet ? open("OVERVIEW") : open("EMPLOYMENT");
            }}
          />
          <ActionCard
            icon={<Trash2 className="text-amber-600" />}
            title="Delete account"
            titleColor="text-red-500"
            handleClick={handleClick}
          />
        </div>
      </section>
    </div>
  );
}
