import { SupportCard } from "@/components/Settings/SupportCard";
import config from "@/config/system-config/settings.config.json";

export default function SupportTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {config.support.map((support, i) => (
        <SupportCard
          key={i}
          icon={support.icon}
          title={support.label}
          detail={support.value}
          highlight={support.isHighlight}
        />
      ))}
    </div>
  );
}
