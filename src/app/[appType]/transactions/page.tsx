"use client";
import { useState } from "react";
import { mockTransactions } from "@/lib/mock-transaction-data";
import Pagination from "./Pagination";
import Table from "@/components/Table";
import { columns } from "./column";
// import TransactionDetails from "./details";
import TransactionHeader from "./headers";
import OnboardingModal from "@/components/Modal/OnboardingModal";
import TransactionDetailsPageModal from "@/modals/transactions/TransactionDetails";

function Transaction() {
  const [currentPage, setCurrentPage] = useState(1); // Start at page 3 for the screenshot
  const totalPages = 6;
  const pageSize = 7;

  const data: any = mockTransactions;
  // Simulated data slice for the current page
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = data.slice(startIndex, startIndex + pageSize);
  const [openTransactionDetails, setTransactionDetails] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const handleClick = (id: string) => {
    setTransactionId(id);
    setTransactionDetails(true);
  };

  return (
    <>
      <div className="space-y-5 py-0 ">
        <TransactionHeader />
        {/* <TransactionDetails /> */}
        <Table
          data={currentData}
          columns={columns(handleClick)}
          loading={false}
        />
        <Pagination totalPages={totalPages} />
      </div>
      {openTransactionDetails && (
        <OnboardingModal
          isOpen={openTransactionDetails}
          title="Transaction details"
          size="md"
          onClose={() => setTransactionDetails(false)}
        >
          <TransactionDetailsPageModal id={transactionId} />
        </OnboardingModal>
      )}
    </>
  );
}

export default Transaction;
