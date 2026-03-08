import Title from "@/components/Title";
import { formattedAmount } from "@/lib/currency-formatter";
import { Bell, Gift, Wallet } from "lucide-react";

// Types for our data
type CashbackTransaction = {
  id: string;
  title: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
};

const transactions: CashbackTransaction[] = [
  {
    id: "1",
    title: "Bonus from Airtime Purchase",
    date: "23 Nov",
    amount: 4.0,
    type: "credit",
  },
  {
    id: "2",
    title: "Use Cashback (Airtime)",
    date: "23 Nov",
    amount: 2.0,
    type: "debit",
  },
];

const CashbackDashboard = () => {
  return (
    <div className="min-h-screen text-slate-900">
      <main className="">
        <header className="mb-8">
          <Title title="Cashbacks" desc="When gifting becomes more memorable" />
        </header>

        <div className="grid grid-cols-3 gap-5">
          {/* Left Section: Stats Cards */}
          <div className="col-span-2 h-fit">
            <div className=" grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Main Total Card */}
              <div className=" bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                <span className="text-slate-500 text-xs mb-2">
                  Total Cashback
                </span>
                <span className="font-bold ">{formattedAmount("NGN", 0)}</span>
              </div>

              {/* Monthly Earnings Card */}
              <div className="bg-button-light rounded-2xl p-5 flex flex-col items-center justify-center text-center ">
                <span className="text-slate-600 text-xs mb-2">
                  Earnings this month
                </span>
                <span className="font-bold  text-orange-500">
                  {formattedAmount("NGN", 0)}
                </span>
              </div>

              {/* Yearly Earnings Card */}
              <div className="bg-button-light rounded-2xl p-5 flex flex-col items-center justify-center text-center">
                <span className="text-slate-600 text-xs mb-2">
                  Earnings this year
                </span>
                <span className="font-bold  text-orange-500">
                  {formattedAmount("NGN", 0)}
                </span>
              </div>
            </div>
          </div>

          {/* Right Section: History */}
          <div className="col-span-1 px-3 border-l border-gray-200">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-6">
              Cashback History
            </h3>

            <div className="space-y-6">
              {transactions.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl ${tx.type === "credit" ? "bg-orange-100 text-orange-600" : "bg-orange-400 text-white"}`}
                    >
                      {tx.type === "credit" ? (
                        <Gift size={20} />
                      ) : (
                        <Wallet size={20} />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-800 leading-tight">
                        {tx.title}
                      </p>
                      <p className="text-xs text-slate-400 mt-1">{tx.date}</p>
                    </div>
                  </div>
                  <span
                    className={`font-bold text-sm ${tx.type === "credit" ? "text-green-600" : "text-slate-900"}`}
                  >
                    {tx.type === "credit" ? "+" : "-"}₦{tx.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CashbackDashboard;
