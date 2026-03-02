import CustomForm from "@/components/CustomForm";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useSignal } from "nabd";
import { formattedAmount } from "@/lib/currency-formatter";
import Button from "@/components/Button";
import CustomInput from "@/components/CustomInput";
import { transferFundchema } from "../../schema/transfer.schema";
import { useState } from "react";
import Input from "@/components/Input";
import { accounts } from "@/stores/walletStore";
import { _copyToClipboard } from "@/lib/copyToClipboard";
import { generateAuthTokenTransfer } from "@/services/dashboard/fund-account";
import { accountFunding, enquiry } from "@/stores/dashboard/fundTransfer";
import { useModal } from "@/hooks/useModal";
import SuccessComponentModal from "@/modals/SuccessComponentModal";
import { showNotify } from "@/lib/notification";
import { closeModal } from "@/appState/appState";

export default function TransferModal() {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const { openModal, closeModal: close } = useModal();
  const account = useSignal<VirtualAccount[]>(accounts);
  const { accountName, accountNumber, bankName } = account[0];
  const form = useForm<{ amount: string }>({
    resolver: zodResolver(transferFundchema),
    defaultValues: {
      amount: "",
    },
  });
  const {
    control,
    formState: { errors },
  } = form;

  const handleSuccess = () => {
    openModal({
      size: "md",
      component: (
        <SuccessComponentModal
          title="Account Funded Successfully"
          description="you have successfully funded your account"
          buttonText="Dismiss"
          onClose={() => {
            close();
            closeModal();
          }}
        />
      ),
    });
  };
  const onSubmit = (value: any) => {
    setAmount(value.amount);
  };
  const handleTransfer = async () => {
    setLoading(true);
    try {
      await generateAuthTokenTransfer();
      const { data } = await enquiry.execute(accountNumber);
      const { data: successData } = await accountFunding.execute({
        sessionId: data.sessionId,
        accountNumber,
        amount,
      });
      handleSuccess();
      setLoading(false);
    } catch (e: any) {
      showNotify.error(e.message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!amount ? (
        <>
          <CustomForm form={form} successFunction={onSubmit}>
            <CustomInput
              control={control}
              id="amount"
              label="Amount"
              name="amount"
              error={errors.amount?.message as string}
            />

            <div className=" grid grid-cols-3 gap-5 pt-10">
              <Button
                className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button className="w-full rounded-full! col-span-2">
                {"Proceed"}
              </Button>
            </div>
          </CustomForm>
        </>
      ) : (
        <>
          <Input
            id="amount"
            label="Amount"
            name="amount"
            value={amount}
            readOnly
          />
          <div className="space-y-5 my-10">
            <p className="font-medium text-sm text-gray-800">Wallet Funding</p>
            <div className="text-center font-medium text-sm space-y-5">
              Transfer {formattedAmount("NGN", amount)} to the account below for
              this transaction only, this session expires in 30 min
              <div className="text-center space-y-4 my-5">
                <p className="text-xs text-tertiary">Account Number</p>
                <div className="flex gap-3 justify-center items-center">
                  <span className="text-xl font-bold text-tertiary">
                    {accountNumber}
                  </span>
                  <span
                    className="p-1 border border-gray-200 text-[8px] font-medium rounded-lg cursor-pointer"
                    onClick={() => _copyToClipboard(accountNumber)}
                  >
                    Copy Number
                  </span>
                </div>
                <p className="text-xs font-semibold">Codalm/Checkout</p>
                <p className="text-xs font-semibold">{bankName}</p>
              </div>
            </div>
          </div>
          <div className=" grid grid-cols-3 gap-5 pt-10">
            <Button
              className="w-full rounded-full! col-span-1 bg-transparent! border border-gray-300 text-gray-700!"
              onClick={closeModal}
            >
              Cancel
            </Button>
            <Button
              loading={loading}
              disabled={loading}
              className="w-full rounded-full! col-span-2"
              onClick={handleTransfer}
            >
              {"I have made the transfer"}
            </Button>
          </div>
        </>
      )}
    </>
  );
}
