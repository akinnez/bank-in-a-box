// "use client";

// import React from "react";
// import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
// import { useStore } from "@nanostores/react";
// import { $transactions } from "@/signals";
// import { formatCurrency, formatDate, cn } from "@/lib/utils";

// const TransactionList: React.FC = () => {
//   const transactions = useStore($transactions);

//   return (
//     <ul aria-label="Transaction history" className="space-y-1">
//       {transactions.map((txn) => (
//         <li
//           key={txn.id}
//           className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
//         >
//           {/* Icon */}
//           <div
//             className={cn(
//               "w-9 h-9 rounded-full flex items-center justify-center shrink-0",
//               txn.type === "credit" ? "bg-green-100" : "bg-red-50"
//             )}
//             aria-hidden="true"
//           >
//             {txn.type === "credit" ? (
//               <ArrowDownLeft size={16} className="text-green-600" />
//             ) : (
//               <ArrowUpRight size={16} className="text-red-400" />
//             )}
//           </div>

//           {/* Details */}
//           <div className="flex-1 min-w-0">
//             <p className="text-sm font-semibold text-gray-800 truncate">
//               {txn.description}
//             </p>
//             <p className="text-xs text-gray-400">{formatDate(txn.date)}</p>
//           </div>

//           {/* Amount */}
//           <p
//             className={cn(
//               "text-sm font-bold shrink-0",
//               txn.type === "credit" ? "text-green-600" : "text-red-500"
//             )}
//           >
//             {txn.type === "credit" ? "+" : "−"}
//             {formatCurrency(Math.abs(txn.amount))}
//           </p>
//         </li>
//       ))}
//     </ul>
//   );
// };

// export default TransactionList;
