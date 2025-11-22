import { useState } from "react";
import { DollarSign } from "lucide-react";
import AddMoneySheet from "../components/AddMoneySheet";
import { useBalance } from "../context/BalanceContext";

export default function Home() {
  const [openAdd, setOpenAdd] = useState(false);

  const { balance } = useBalance();

  // ⬅ Si Firebase aún no cargó, mostramos un loading muy pequeño
  if (balance === null) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-5 pb-24 relative">

      {/* Cash Balance Card */}
      <div className="bg-neutral-900 rounded-3xl p-6 mb-6 shadow-lg">
        <div className="text-gray-400 text-sm mb-1">Cash balance</div>

        <div className="text-4xl font-semibold mb-4">
          ${balance.toFixed(2)}
        </div>

        <div className="flex gap-3">
          <button
            className="flex-1 bg-green-500 text-black py-3 rounded-2xl font-semibold"
            onClick={() => setOpenAdd(true)}
          >
            Add money
          </button>

          <button className="flex-1 bg-neutral-800 py-3 rounded-2xl font-semibold">
            Withdraw
          </button>
        </div>
      </div>

      {/* Explore Section */}
      <div className="mb-3 text-gray-300 text-lg font-semibold">Explore</div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-neutral-900 rounded-2xl p-5 flex flex-col gap-2 shadow-md">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <DollarSign size={22} />
          </div>
          <div className="font-medium">Savings</div>
          <div className="text-gray-400 text-sm">Up to 4% interest</div>
        </div>

        <div className="bg-neutral-900 rounded-2xl p-5 flex flex-col gap-2 shadow-md">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            ₿
          </div>
          <div className="font-medium">Bitcoin</div>
          <div className="text-gray-400 text-sm">Learn and invest</div>
        </div>

        <div className="bg-neutral-900 rounded-2xl p-5 flex flex-col gap-2 shadow-md">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
            📈
          </div>
          <div className="font-medium">Stocks</div>
          <div className="text-gray-400 text-sm">Invest easily</div>
        </div>

        <div className="bg-neutral-900 rounded-2xl p-5 flex flex-col gap-2 shadow-md">
          <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
            🏛️
          </div>
          <div className="font-medium">Taxes</div>
          <div className="text-gray-400 text-sm">File now</div>
        </div>
      </div>

      {openAdd && <AddMoneySheet onClose={() => setOpenAdd(false)} />}
    </div>
  );
}
