interface StepperProps {
  steps: React.ReactNode[];
  current: number;
}

export default function Stepper({ steps, current }: StepperProps) {
  return (
    <div>
      <div className="flex gap-2 mb-4">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${
              i <= current ? "bg-yellow-500" : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {steps[current]}
    </div>
  );
}
