export type CreateWallet = {
  bvn?: string;
  nin?:string
  dateOfBirth: string;
  phone?: string | number;
  email?: string
  verificationId?: string
  code?: string
};