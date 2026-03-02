/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║            SAVINGS MODULE — PLUG & PLAY CONFIGURATION           ║
 * ║  Edit anything here. Never touch component files for content.   ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

import type {
  PlanConfig,
  PlanId,
  BalanceStat,
  Transaction,
  Beneficiary,
  DashboardTabId,
} from "@/features/dashboard/types";

// ─── Branding ────────────────────────────────────────────────────────────────
export const BRAND = {
  name: "Cydere",
  logoText: "Cydere",
} as const;

// ─── Currency ────────────────────────────────────────────────────────────────
export const CURRENCY = {
  symbol: "₦",
  code: "NGN",
  locale: "en-NG",
} as const;

// ─── Logged-in user (replace with real auth data in production) ──────────────
export const MOCK_USER = {
  name: "Midaera Zaird",
  initials: "MZ",
  accountNumber: "2039 4872 9234",
  tier: "Tier 2",
  tierColor: "bg-yellow-100 text-yellow-800",
} as const;

// ─── Account Balances ────────────────────────────────────────────────────────
export const INITIAL_BALANCES = {
  available: 60.0,
  ledger: 100_000.0,
  totalSavings: 120_000.23,
} as const;

export const BALANCE_STATS: BalanceStat[] = [
  { label: "Available Balance", key: "available" },
  { label: "Ledger Balance", key: "ledger" },
  { label: "Total Savings", key: "totalSavings", accent: true },
];

// ─── Savings Plans ────────────────────────────────────────────────────────────
export const PLANS: PlanConfig[] = [
  {
    id: "annual-savings",
    name: "Annual Savings",
  },
  {
    id: "house-savings",
    name: "House Savings",
    details:{
      title:"",
      desc:"",
      savingsDetail: [
        {
          label:"Start Date",
          id:"startDate"
        },
        {
          label:"Maturity Date",
          id:"maturityDate"
        },
        {
          label:"Suggested Contribution",
          id:"contribution"
        },
        {
          label:"Withdrawal Date",
          id:"withdrawalDate"
        },
      ]
    }
  },
  {
    id: "smart-savings",
    name: "Smart Savings",
    description:"Smart savings is an effective way to manage liquidity. By committing a lump sum for a specified period, you receive your interest."
  }
];



// ─── Dropdown Options ─────────────────────────────────────────────────────────

export const RELATIONSHIPS = [
  { label: "Spouse", value: "spouse" },
  { label: "Child", value: "child" },
  { label: "Parent", value: "parent" },
  { label: "Sibling", value: "sibling" },
  { label: "Friend", value: "friend" },
  { label: "Self", value: "self" },
];

export const BENEFIT_TENOR_OPTIONS = [
  { label: "3 Months", value: "3" },
  { label: "6 Months", value: "6" },
  { label: "9 Months", value: "9" },
  { label: "12 Months", value: "12" },
  { label: "18 Months", value: "18" },
  { label: "24 Months", value: "24" },
];

export const SMART_LOCK_TENOR_OPTIONS = [
  { label: "30 Days", value: "30" },
  { label: "60 Days", value: "60" },
  { label: "90 Days", value: "90" },
  { label: "180 Days", value: "180" },
  { label: "365 Days", value: "365" },
];

export const BENEFIT_ROLLOVER_OPTIONS = [
  { label: "Auto Rollover", value: "auto" },
  { label: "No Rollover", value: "none" },
  { label: "Rollover Principal Only", value: "principal" },
];

export const SMART_LOCK_ROLLOVER_OPTIONS = [
  { label: "Auto Rollover", value: "auto" },
  { label: "No Rollover", value: "none" },
];

export const SOURCE_ACCOUNTS = [
  { label: "Current Account — ₦60.00", value: "current" },
  { label: "Savings Account — ₦100,000.00", value: "savings" },
];

// ─── Dashboard Navigation ─────────────────────────────────────────────────────
export const  DASHBOARD_TABS: PlanConfig[] = [
    {
    id: "smart-savings",
    name: "Smart Savings",
    description:"Smart savings is an effective way to manage liquidity. By committing a lump sum for a specified period, you receive your interest.",
  },
   {
    id: "benefit-savings",
    name: "Spend and Save",
    description:"Spend and save is a disciplined savings plan that encourages the development of a saving habit."
  },
   {
    id: "smart-lock",
    name: "Smart Lock",
    description:"Smart lock  is an effective way to manage liquidity. By committing a lump sum for a specified period, you receive your interest."
  }
];

// ─── Sidebar Navigation ───────────────────────────────────────────────────────
export const SIDEBAR_NAV = [
  { id: "dashboard", label: "Dashboard", icon: "home" },
  { id: "savings", label: "Savings", icon: "piggy-bank" },
  { id: "loans", label: "Loans", icon: "credit-card" },
  { id: "investments", label: "Investments", icon: "trending-up" },
  { id: "transfers", label: "Transfers", icon: "arrow-right-left" },
  { id: "bills", label: "Bills", icon: "receipt" },
  { id: "settings-nav", label: "Settings", icon: "settings" },
] as const;

export type SidebarNavId = (typeof SIDEBAR_NAV)[number]["id"];

// ─── Mock Transactions ────────────────────────────────────────────────────────
export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "txn001",
    description: "Smart Lock — Emergency Fund",
    amount: -120_000,
    date: "2024-01-15",
    type: "debit",
    status: "completed",
  },
  {
    id: "txn002",
    description: "Interest Credit — Benefit Plan",
    amount: 1_200.23,
    date: "2024-01-10",
    type: "credit",
    status: "completed",
  },
  {
    id: "txn003",
    description: "Benefit Savings — Monthly Contribution",
    amount: -50_000,
    date: "2024-01-05",
    type: "debit",
    status: "completed",
  },
  {
    id: "txn004",
    description: "Maturity Payout",
    amount: 22_000,
    date: "2023-12-28",
    type: "credit",
    status: "completed",
  },
];

// ─── Mock Beneficiaries ───────────────────────────────────────────────────────
export const MOCK_BENEFICIARIES: Beneficiary[] = [
  {
    id: "ben001",
    name: "Amaka Johnson",
    relationship: "Spouse",
    phone: "08012345678",
    email: "amaka@email.com",
  },
  {
    id: "ben002",
    name: "Tunde Zaird",
    relationship: "Child",
    phone: "08098765432",
    email: "tunde@email.com",
  },
];

// ─── Copy & Messaging ─────────────────────────────────────────────────────────
export const MESSAGES = {
  planCreated: "Your plan has been set up successfully!",
  planError: "Something went wrong. Please try again.",
  validationError: "Please fill all required fields correctly.",
  copied: "Account number copied!",
} as const;

export const CONGRATS = {
  title: "Congratulations!",
  subtitle: "Your plan is now active",
  body: "Your savings plan has been created and activated. You can monitor it from your dashboard.",
  cta: "Back to Dashboard",
} as const;

export const REVIEW_SCREEN = {
  title: "Summary",
  description: "Review your plan details before confirming",
  confirmCta: "Confirm",
  cancelCta: "Cancel",
} as const;

// ─── Validation Rules ─────────────────────────────────────────────────────────
export const VALIDATION = {
  benefitMinAmount: 1_000,
  smartLockMinAmount: 5_000,
  phoneRegex: /^0[789][01]\d{8}$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

// ─── Plan-specific form field metadata ───────────────────────────────────────
// This drives what labels, placeholders and options each form step shows.
// Change any string here; never touch the form component.

export const BENEFIT_FORM_META = {
  step1: {
    title: "Set Up Your Benefit Savings Plan",
    description: "Enter your beneficiary details",
    fields: {
      beneficiaryName: { label: "Beneficiary Name", placeholder: "Enter full name" },
      relationship: { label: "Relationship", placeholder: "Select relationship" },
      beneficiaryPhone: { label: "Beneficiary Phone", placeholder: "e.g. 08012345678" },
      beneficiaryEmail: { label: "Beneficiary Email (optional)", placeholder: "Enter email address" },
    },
  },
  step2: {
    title: "Set Up Your Benefit Savings Plan",
    description: "Enter plan details",
    fields: {
      planName: { label: "Plan Name", placeholder: "e.g. My Savings Goal" },
      amount: { label: "Amount (₦)", placeholder: "Minimum ₦1,000" },
      tenor: { label: "Tenor", placeholder: "Select tenor" },
      rollover: { label: "Rollover Option", placeholder: "Select rollover option" },
      sourceAccount: { label: "Source Account", placeholder: "Select source account" },
    },
  },
} as const;

export const SMART_LOCK_FORM_META = {
  title: "Set Up Your Smart Lock Plan",
  description: "Define lock amount and duration",
  fields: {
    planName: { label: "Plan Name", placeholder: "e.g. Emergency Fund" },
    amount: { label: "Amount (₦)", placeholder: "Minimum ₦5,000" },
    tenor: { label: "Lock Duration", placeholder: "Select duration" },
    rollover: { label: "Rollover Option", placeholder: "Select rollover option" },
    sourceAccount: { label: "Source Account", placeholder: "Select source account" },
  },
} as const;

// ─── Invite / Settings modal ──────────────────────────────────────────────────
export const SETTINGS_META = {
  title: "Invite Settings",
  description: "Configure notifications and plan preferences",
  options: [
    {
      key: "emailNotifications",
      label: "Email Notifications",
      description: "Receive plan updates via email",
      default: true,
    },
    {
      key: "autoRenewal",
      label: "Auto Renewal",
      description: "Automatically renew matured plans",
      default: false,
    },
    {
      key: "smsAlerts",
      label: "SMS Alerts",
      description: "Get SMS alerts on plan activity",
      default: true,
    },
  ],
} as const;

// ─── Summary quick stats ──────────────────────────────────────────────────────
export const SUMMARY_STATS = [
  { label: "Today's Yield", value: "₦45.20", change: "+2.3%", positive: true },
  { label: "Next Maturity", value: "Mar 15, 2025", change: "Benefit Plan", positive: null },
] as const;
