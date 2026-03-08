import { resource, signal } from "nabd";
import { getReferralDetails, getReferrals } from "./services";

export const currentPage = signal("1");
export const pageLimit = signal("10");

const initialReferals = {
  totalEarnings: 0,
  totalReferrals: 0,
  referralCode: "",
};
export const referral = signal(initialReferals);

const referralDetails = resource({
    fetch: async () => {
      const res = await getReferralDetails();
      referral.set(res.data);
      return res.data;
    },
  });

export const referralDetailsList = resource({
    fetch: async () => {
      const page = currentPage.peek();
    const limit = pageLimit.peek();
      if (!page || !limit) return [];
      const res = await getReferrals(page, limit);
      return res.data;
    },
    tags: ["referral_list"],
  });
