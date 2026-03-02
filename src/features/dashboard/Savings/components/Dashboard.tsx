
import { DASHBOARD_TABS } from "@/features/dashboard/config";
import { cn } from "@/lib/utils";
import Card from "@/components/Card";
import { ArrowRight } from "lucide-react";

const Dashboard: React.FC = () => {
  return (
    <section>
      <h2 className="font-semibold text-sm mb-3">Create a Saving Plan</h2>
      {/* Tab bar */}
      <div className="space-y-5">
        {DASHBOARD_TABS.map((e) => (
          <Card
          key={e.id}
            aria-label={`Card-${e.id}`}
            className={cn(
              "shadow! relative text-left rounded-2xl border border-gray-100 p-5 cursor-pointer",
              "hover:border-button hover:shadow-md",
              "transition-all duration-200 group",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button"
            )}
          >
            <div className="p-5 bg-button-light rounded-full w-fit mb-2">
              {e.icon}
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-sm text-gray-800">{e.name}</h3>
              <span className="text-xs text-gray-500">{e.description}</span>
            </div>
            <p className="text-secondary font-semibold text-xs flex items-center gap-3 mt-5">
              Create a plan <ArrowRight size={14}/>
              </p> 
          </Card>
        ))}
      </div>

    </section>
  );
};

export default Dashboard;
