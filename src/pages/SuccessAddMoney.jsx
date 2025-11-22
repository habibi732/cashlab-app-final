import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { useBalance } from "../context/BalanceContext";

export default function SuccessAddMoney() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addMoney } = useBalance();
  const amount = location.state?.amount || 0;

  // Evita que useEffect corra 2 veces en StrictMode
  const executed = useRef(false);

  useEffect(() => {
    if (!executed.current && amount > 0) {
      addMoney(amount);
      executed.current = true; // Marca como ejecutado
    }
  }, [amount]);

  return (
    <div className="h-screen bg-black text-white flex flex-col justify-between p-6">

      <button
        onClick={() => navigate("/")}
        className="text-gray-400 text-xl self-start"
      >
        ✕
      </button>

      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center mb-6">
          <Check size={32} className="text-white" />
        </div>

        <h2 className="text-2xl font-semibold text-center">
          You added ${amount} to your balance
        </h2>
      </div>

      <button
        onClick={() => navigate("/")}
        className="w-full py-4 bg-green-500 text-black rounded-full text-lg font-semibold"
      >
        Done
      </button>

    </div>
  );
}
