const TransactionItem = ({ name, date, amount }: any) => (
  <div className="flex justify-between items-center py-2">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center font-bold text-orange-600 text-xs">
        {name[0]}
      </div>
      <div>
        <p className="text-sm font-bold">{name}</p>
        <p className="text-[10px] text-gray-400">11:23 AM | {date}</p>
      </div>
    </div>
    <p className="text-sm font-bold">{amount}</p>
  </div>
);
export default TransactionItem;
