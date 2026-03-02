import BackButton from "@/components/BackButton";
import Button from "@/components/Button";
import { useModal } from "@/hooks/useModal";
import FilterModal from "@/modals/transactions/FilterModal";
import { ListFilter } from "lucide-react";
import Link from "next/link";

function TransactionHeader() {
  const { openModal, closeModal } = useModal();

  const handleOpenSettings = () => {
    openModal({
      title: "Filter",
      size: "md",
      component: <FilterModal closeModal={closeModal} />,
    });
  };

  return (
    <div className="flex justify-between items-center">
      <div>
        <BackButton />
        <h2 className="text-2xl font-semibold my-3">Transaction History</h2>
        {/* <span className="text-sm text-gray-500">
          Review all your transactions here
        </span> */}
      </div>
      <div className="flex gap-2">
        <button
          onClick={handleOpenSettings}
          className="p-2 rounded-full border border-gray-300"
        >
          <ListFilter className="h-4 w-4 " />
        </button>
        {/* <Link href={"/${params.appType}transactions/download"}>
          <Button size="sm" className="!px-10">
            Generate Statement
          </Button>
        </Link> */}
      </div>
    </div>
  );
}
export default TransactionHeader;
