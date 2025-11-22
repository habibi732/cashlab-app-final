import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddCustomAmount() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState("");

  const handlePress = (val) => {
    if (val === "back") {
      setAmount(amount.slice(0, -1));
      return;
    }

    // Limitar a 6 dígitos
    if (amount.length >= 6) return;

    setAmount(amount + val);
  };

  const handleContinue = () => {
    if (!amount || amount === "0") return;

    // 🔥 Navegar a VerifySSN enviando el amount
    navigate("/verify-ssn", { state: { amount: Number(amount) } });
  };

  return (
    <div className="flex flex-col h-screen bg-black text-white p-6">

      {/* Top bar */}
      <div className="text-center text-lg mb-10">Add money</div>

      {/* Amount */}
      <div className="flex-1 flex items-center justify-center text-6xl font-semibold">
        ${amount || "0"}
      </div>

      {/* Numpad */}
      <div className="grid grid-cols-3 gap-6 mb-6 text-3xl">

        {["1","2","3","4","5","6","7","8","9","0"].map((num) => (
          <button
            key={num}
            onClick={() => handlePress(num)}
            className="py-4 bg-neutral-900 rounded-2xl"
          >
            {num}
          </button>
        ))}

        {/* Backspace */}
        <button
          onClick={() => handlePress("back")}
          className="py-4 bg-neutral-900 rounded-2xl"
        >
          ⌫
        </button>

      </div>

      {/* Continue button */}
      <button
        onClick={handleContinue}
        className="w-full py-4 mb-4 text-black text-xl bg-green-500 font-semibold rounded-full"
      >
        Continue
      </button>

    </div>
  );
}
