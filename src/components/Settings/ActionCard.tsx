export const ActionCard = ({
  icon,
  title,
  subtitle,
  titleColor = "text-slate-900",
  handleClick,
}: any) => (
  <div
    className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm min-w-70 cursor-pointer hover:shadow-md transition-shadow"
    onClick={handleClick}
  >
    <div className="flex items-center p-3 bg-button rounded-lg">{icon}</div>
    <div className="flex flex-col">
      <span className={`font-semibold text-sm text-gray-800 ${titleColor}`}>
        {title}
      </span>
      {subtitle && (
        <span className="text-[#3858EA] text-sm font-semibold cursor-pointer">
          {subtitle}
        </span>
      )}
    </div>
  </div>
);
