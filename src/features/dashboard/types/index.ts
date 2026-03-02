import { JSX, ReactNode } from "react";

// ─── Shared Option Type (matches your existing codebase) ────────────────────
export interface Option {
  label: string;
  value: string;
  icon?: string;
  disabled?: boolean;
}

// ─── Plan Types ──────────────────────────────────────────────────────────────
export type PlanId = "annual-savings"|"benefit-savings" | "smart-lock"|"house-savings" | "smart-savings";

export interface PlanConfig {
  id: PlanId;
  name: string;
  description?: string;
  details?:any,
  icon?: string | ReactNode | JSX.Element;
  
}

// ─── Form Value Types ────────────────────────────────────────────────────────
export interface BenefitStep1Values {
  beneficiaryName: string;
  relationship: string;
  beneficiaryPhone: string;
  beneficiaryEmail: string;
}

export interface BenefitStep2Values {
  planName: string;
  amount: string;
  tenor: string;
  rollover: string;
  sourceAccount: string;
}

export type BenefitPlanValues = BenefitStep1Values & BenefitStep2Values;

export interface SmartLockValues {
  planName: string;
  amount: string;
  tenor: string;
  rollover: string;
  sourceAccount: string;
}

// ─── Saved Plan ──────────────────────────────────────────────────────────────
export interface SavedPlan {
  id: string;
  type: PlanId;
  name: string;
  amount: number;
  tenor: string;
  createdAt: string;
  status: "active" | "matured" | "pending";
}

// ─── Dashboard / Account ─────────────────────────────────────────────────────
export interface BalanceStat {
  label: string;
  key: "available" | "ledger" | "totalSavings";
  accent?: boolean;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: "credit" | "debit";
  status: "completed" | "pending" | "failed";
}

export interface Beneficiary {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

// ─── UI State Types ──────────────────────────────────────────────────────────
export type ActiveModal = PlanId | "invite-settings" | "withdrawal" | null;
export type FlowStep = "form" | "review" | "success";
export type DashboardTabId = "summary" | "beneficiaries" | "transactions" | "settings";
export type DashboardTab = "overview" | "savings" | "invest" | "overdraft";

export interface ToastState {
  message: string;
  type: "success" | "error" | "info";
}
