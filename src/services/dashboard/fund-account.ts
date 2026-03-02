import { apiClient } from "@/lib/api-client";
import axios from "axios";

export async function SimulateAccounFunding(data: {
  sessionId: string;
  accountNumber: string;
  amount: string;
}) {
  const payload = {
    saveBeneficiary: false,
    nameEnquiryReference: data.sessionId,
    debitAccountNumber: "0105156901",
    beneficiaryBankCode: "999240",
    beneficiaryAccountNumber: data.accountNumber,
    amount: Number(data.amount),
    narration: "Transfer test",
    paymentReference: "xxxxxccx",
  };
  const res = await axios.post(`https://api.sandbox.safehavenmfb.com/transfers`, payload,{});
  return res.data;
}
export async function generateAuthTokenTransfer() {
  const res = await axios.post(
    `https://api.sandbox.safehavenmfb.com/oauth2/token`,
    {
      grant_type: "client_credentials",
      client_id: "{{client_id}}",
      client_assertion: "{{client_assertion}}",
      client_assertion_type:
        "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
    },
  );
  return res.data;
}

export async function nameEnquiry(accountNumber: string) {
  const payload = {
    bankCode: "999240",
    accountNumber,
  };
  const res = await axios.post(`https://api.sandbox.safehavenmfb.com/transfers/name-enquiry`, payload);
  return res.data;
}
