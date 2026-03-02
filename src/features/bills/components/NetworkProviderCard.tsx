import Image from "next/image";

export default function NetworkProviderCard({
  tabs,
  currentTab,
  onTabChange,
}: {
  tabs: any[];
  currentTab: number;
  onTabChange: (index: number) => void;
 
}) {
  return (
    <>
      <div className="flex items-center gap-4 bg-[#fdfdfd] p-1 rounded-md">
        {tabs?.map((tab, index) => (
          <div
            key={index}
            onClick={() => onTabChange(index)}
            className={`p-3 rounded-lg flex justify-center items-center ${
              currentTab === index
                ? "border border-button bg-button-light"
                : "bg-gray-100"
            }`}
          >
            <Image
              src={tab.icon}
              alt={"icons"}
              width={40}
              height={40}
              className="rounded-full! "
            />
          </div>
        ))}
      </div>
    </>
  );
}
