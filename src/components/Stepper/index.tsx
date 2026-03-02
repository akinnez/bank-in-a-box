"use client";

type StepperProps = {
  currentStep: number;
};

export default function Stepper({ currentStep }: StepperProps) {
  const steps = ["profile", "pin", "verify"];
  return (
    <div className="flex items-center gap-4 w-full">
      {steps.map((step, i) => (
        <div key={i} className="flex-1 flex items-center gap-0.5">
          <div
            className={`flex-1 h-0.5
              ${i < currentStep ? "bg-yellow-500" : "bg-gray-300"}`}
          />
        </div>
      ))}
    </div>
  );
}
