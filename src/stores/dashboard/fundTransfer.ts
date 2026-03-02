import apiStore from "@/apiClient/apiStore";
import { nameEnquiry, SimulateAccounFunding } from "@/services/dashboard/fund-account";

export const accountFunding = apiStore({
  mutation: (funding: {sessionId:string,accountNumber: string, amount:string}) => SimulateAccounFunding(funding),
  onSuccess: (res: DataResponse<any>) => res,
});

export const enquiry = apiStore({
  mutation: (accountNumber: string) => nameEnquiry(accountNumber),
  onSuccess: (res:DataResponse<any>) => res,
});