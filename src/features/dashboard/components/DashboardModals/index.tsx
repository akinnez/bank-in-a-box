import { useSignal } from "nabd";
import { $activeModal } from "../../signals";
import OnboardingModal from "@/components/Modal/OnboardingModal";

export default function DashboardModals() {
    const activeModal = useSignal($activeModal) 
 
  return (
    <>
    {
        activeModal=="house-savings" && <OnboardingModal title=>

        </OnboardingModal>
    }
    {
         activeModal =="withdrawal" && <OnboardingModal>

         </OnboardingModal>
    }  
    

    </>
  );
}
