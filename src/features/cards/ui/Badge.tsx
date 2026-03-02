interface BadgeProps {
  label: string;
  variant?: "success" | "warning" | "danger" | "neutral";
}

export default function Badge({ label, variant = "neutral" }: BadgeProps) {
  const styles = {
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-yellow-100 text-yellow-800",
    danger: "bg-red-100 text-red-700",
    neutral: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-medium ${styles[variant]}`}
    >
      {label}
    </span>
  );
}
