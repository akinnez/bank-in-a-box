import Button from "../Button";

export default function Tab({
  tabs,
  currentTab,
  onTabChange,
}: {
  tabs: Option[];
  currentTab: string;
  onTabChange: (index: string) => void;
}) {
  return (
    <div className="flex items-center gap-4 bg-[#EFEFEF] p-1 rounded-md">
      {tabs.map((tab, index) => (
        <Button
          key={index}
          className={`w-full capitalize ${
            currentTab === tab.value
              ? "bg-button-light! text-secondary!"
              : "bg-white text-[#4E4E4E]!"
          }`}
          onClick={() => onTabChange(tab.value)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
}
