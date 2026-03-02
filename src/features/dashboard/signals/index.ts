/**
 * ═══════════════════════════════════════════════════════
 *  SIGNAL STORE — nanostores
 *  All reactive state lives here.
 *  Components subscribe with useStore() from @nanostores/react
 * ═══════════════════════════════════════════════════════
 */

import { action,signal, computed, asReadonly } from "nabd";
import type {
  ActiveModal,
  FlowStep,
  DashboardTabId,
  BenefitPlanValues,
  SmartLockValues,
  SavedPlan,
  ToastState,
  DashboardTab,
  PlanId,
} from "@/features/dashboard/types";
import {
  INITIAL_BALANCES,
  MOCK_TRANSACTIONS,
  MOCK_BENEFICIARIES,
  MESSAGES,
} from "@/features/dashboard/config";
import { generateId } from "@/lib/utils";
import { formattedAmount } from "@/lib/currency-formatter";

// ─── UI signals ────────────────────────────────────────────────────────────────

/** Which modal is open */
export const $activeModal = signal<ActiveModal>(null);

/** Current position inside the active modal flow */
export const $flowStep = signal<FlowStep>("form");

/** Step within multi-step forms (1-based) */
export const $formStep = signal<number>(1);

/** Active dashboard tab */
export const activeTab = signal<DashboardTab>("overview");

export const setActiveTab = action((tab:DashboardTab)=>{
  return activeTab.set(tab)
})

/** Active sidebar page */
export const $activePage = signal<string>("");

/** Whether balance amounts are visible */
export const $balanceVisible = signal<boolean>(true);

/** Global loading flag (used during async submit) */
export const $isLoading = signal<boolean>(false);

/** Global toast notification state */
export const $toast = signal<ToastState | null>(null);

// ─── Account / Balance signal ────────────────────────────────────────────────────

export const $balances = signal<{
  available: number;
  ledger: number;
  totalSavings: number;
}>({ ...INITIAL_BALANCES });

// ─── Computed formatted balances ─────────────────────────────────────────────

export const $formattedAvailable = computed(() =>
  formattedAmount('NGN',$balances.peek().available)
);
export const $formattedLedger = computed(() =>
  formattedAmount('NGN',$balances.peek().ledger)
);
export const $formattedTotalSavings = computed(() =>
  formattedAmount('NGN',$balances.peek().totalSavings)
);

// ─── Benefit Savings Plan Form State ─────────────────────────────────────────

const EMPTY_BENEFIT_FORM: BenefitPlanValues = {
  beneficiaryName: "",
  relationship: "",
  beneficiaryPhone: "",
  beneficiaryEmail: "",
  planName: "",
  amount: "",
  tenor: "",
  rollover: "",
  sourceAccount: "",
};

export const $benefitForm = signal<BenefitPlanValues>({ ...EMPTY_BENEFIT_FORM });

// ─── Smart Lock Form State ────────────────────────────────────────────────────

const EMPTY_SMART_LOCK_FORM: SmartLockValues = {
  planName: "",
  amount: "",
  tenor: "",
  rollover: "",
  sourceAccount: "",
};

export const $smartLockForm = signal<SmartLockValues>({ ...EMPTY_SMART_LOCK_FORM });

// ─── Saved Plans (grows as user creates plans) ────────────────────────────────

export const $savedPlans = signal<SavedPlan[]>([]);
export const $planId = signal<PlanId | null>(null);
export const setPlanId = action((planId:PlanId)=>{
    $planId.set(planId)
})

// ─── Transactions & Beneficiaries ────────────────────────────────────────────

export const $transactions = signal([...MOCK_TRANSACTIONS]);
export const $beneficiaries = signal([...MOCK_BENEFICIARIES]);

// ─── Settings toggles ────────────────────────────────────────────────────────

export const $settings = signal<Record<string, boolean>>({
  emailNotifications: true,
  autoRenewal: false,
  smsAlerts: true,
});

// ═══════════════════════════════════════════════════════
//  ACTIONS
// ═══════════════════════════════════════════════════════

// ─── Toast ────────────────────────────────────────────────────────────────────

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export function showToast(message: string, type: ToastState["type"] = "info") {
  if (toastTimer) clearTimeout(toastTimer);
  $toast.set({ message, type });
  toastTimer = setTimeout(() => $toast.set(null), 4500);
}

// ─── Modal flow ───────────────────────────────────────────────────────────────

export function openModal(modal: ActiveModal) {
  $activeModal.set(modal);
}

export function closeModal() {
  $activeModal.set(null);
}

export function goToReview() {
  $flowStep.set("review");
}

export function goBackToForm() {
  $flowStep.set("form");
}

export function nextStep() {
  $formStep.set($formStep.get() + 1);
}

export function prevStep() {
  const cur = $formStep.get();
  if (cur > 1) $formStep.set(cur - 1);
}

// ─── Form field setters ───────────────────────────────────────────────────────

export function setBenefitField<K extends keyof BenefitPlanValues>(
  key: K,
  value: BenefitPlanValues[K]
) {
  $benefitForm.update((e)=>{
    return{
      ...e,
      [key]: value
    }
  });
}

export function setSmartLockField<K extends keyof SmartLockValues>(
  key: K,
  value: SmartLockValues[K]
) {
  $smartLockForm.update((e)=>{
    return{
      ...e,
      [key]: value
    }
  });
}

// ─── Async plan submission ────────────────────────────────────────────────────

async function fakeFetch(ms = 1500): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function submitBenefitPlan(): Promise<void> {
  $isLoading.set(true);
  try {
    await fakeFetch();
    const form = $benefitForm.get();
    const amt = parseFloat(form.amount) || 0;

    const plan: SavedPlan = {
      id: generateId("benefit"),
      type: "benefit-savings",
      name: form.planName,
      amount: amt,
      tenor: `${form.tenor} months`,
      createdAt: new Date().toISOString(),
      status: "active",
    };

    $savedPlans.set([...$savedPlans.get(), plan]);

    // Optimistic balance update
    const bal = $balances.get();
    $balances.update((e)=>{
      return{
        ...e, totalSavings:bal.totalSavings + amt, available:Math.max(0, bal.available - amt)
      }
    }   );
   

    $flowStep.set("success");
    showToast(MESSAGES.planCreated, "success");
  } catch {
    showToast(MESSAGES.planError, "error");
  } finally {
    $isLoading.set(false);
  }
}

export async function submitSmartLock(): Promise<void> {
  $isLoading.set(true);
  try {
    await fakeFetch();
    const form = $smartLockForm.get();
    const amt = parseFloat(form.amount) || 0;

    const plan: SavedPlan = {
      id: generateId("lock"),
      type: "smart-lock",
      name: form.planName,
      amount: amt,
      tenor: `${form.tenor} days`,
      createdAt: new Date().toISOString(),
      status: "active",
    };

    $savedPlans.set([...$savedPlans.get(), plan]);

    const bal = $balances.get();
   $balances.update((e)=>{
      return{
        ...e, totalSavings:bal.totalSavings + amt, available:Math.max(0, bal.available - amt)
      }
    }   );
    $flowStep.set("success");
    showToast(MESSAGES.planCreated, "success");
  } catch {
    showToast(MESSAGES.planError, "error");
  } finally {
    $isLoading.set(false);
  }
}

export function updateSetting(key: string, value: boolean) {
  $settings.update(()=>{
    return{
      [key]: value
    }
  });
}
