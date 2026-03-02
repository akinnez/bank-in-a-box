import SuccessComponentModal from "@/modals/SuccessComponentModal";
import Image from "next/image";

export default function AccountCreatedSuccessful() {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-5rem)]">
      <div className="max-w-md mx-auto">
        <SuccessComponentModal
          title="Account Created"
          description="Your account is now ready.Explore our card features to manage your transactions"
          href="/login"
          buttonText="Proceed to Login"
          withLogo
        ></SuccessComponentModal>
      </div>
    </div>
  );
}
