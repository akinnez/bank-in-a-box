export const InputGroup = ({
  label,
  value,
  isPhone,
}: {
  label: string;
  value: string;
  isPhone?: boolean;
}) => (
  <div className="flex flex-col gap-2">
    <label className="text-sm font-semibold text-slate-700">{label}</label>
    <div className="relative">
      {isPhone && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1 border-r pr-2 h-1/2">
          🇳🇬
        </span>
      )}
      <input
        disabled
        className={`w-full p-3 bg-white border border-gray-200 rounded-lg text-slate-400 text-sm ${isPhone ? "pl-14" : "pl-4"}`}
        value={value}
      />
    </div>
  </div>
);
