import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function VerifySSN() {
  const navigate = useNavigate();
  const location = useLocation();
  const amount = location.state?.amount;

  const [value, setValue] = useState("");

  const handlePress = (v) => {
    if (v === "del") {
      setValue((prev) => prev.slice(0, -1));
      return;
    }
    if (value.length < 4) setValue((prev) => prev + v);
  };

  const handleNext = () => {
    navigate("/loading-add-money", { state: { amount } });
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col justify-between">

      <div>
        {/* Close */}
        <button onClick={() => navigate(-1)} className="text-gray-400 mb-6">
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-3">
          What are the last 4 digits of your social security number?
        </h2>

        <p className="text-gray-400 mb-6">
          We're legally required to collect this to confirm you're really you.
        </p>

        <div className="mb-2 text-gray-400">Last 4 of SSN</div>

        {/* Input */}
        <div className="bg-neutral-900 p-4 rounded-xl text-2xl tracking-widest mb-2">
          {value.padEnd(4, "•")}
        </div>

        <div className="flex items-center text-gray-500 text-sm gap-2">
          🔒 Secured with 256-bit encryption
        </div>

        <button
          onClick={handleNext}
          disabled={value.length !== 4}
          className={`
            w-full mt-6 py-3 rounded-full font-semibold
            ${value.length === 4
              ? "bg-green-500 text-black"
              : "bg-neutral-800 text-gray-600"}
          `}
        >
          Next
        </button>
      </div>

      {/* Numeric keyboard */}
      <div className="grid grid-cols-3 gap-6 text-3xl mt-10 mb-6">
        {[1,2,3,4,5,6,7,8,9,"",0,"del"].map((key, i) => (
          <button
            key={i}
            disabled={key === ""}
            onClick={() => handlePress(key === "del" ? "del" : key)}
            className="text-white text-center disabled:opacity-0"
          >
            {key === "del" ? "⌫" : key}
          </button>
        ))}
      </div>
    </div>
  );
}
