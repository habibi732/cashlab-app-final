import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function AddMoneySheet({ onClose }) {
  const navigate = useNavigate();
  const presetAmounts = [10, 25, 50, 100, 200];

  const [selected, setSelected] = useState(null);

  const handleSelect = (value) => {
    setSelected(value);

    // Si elige "custom", cerrar sheet y navegar
    if (value === "custom") {
      onClose();
      navigate("/add-custom-amount");
    }
  };

  const handleContinue = () => {
    if (!selected) return;

    onClose();

    // 🔥 Si es custom → navegar sin amount
    if (selected === "custom") {
      navigate("/add-custom-amount");
      return;
    }

    // 🔥 Si es un monto preset → enviar amount a VerifySSN
    navigate("/verify-ssn", { state: { amount: selected } });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-end z-50">
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        exit={{ y: 300 }}
        transition={{ duration: 0.25 }}
        className="bg-neutral-900 w-full rounded-t-3xl p-6 pb-10"
      >
        <div className="w-12 h-1.5 bg-neutral-700 rounded-full mx-auto mb-6"></div>

        <div className="text-xl font-semibold mb-4">Add money</div>

        <div className="grid grid-cols-3 gap-3 mb-5">
          {presetAmounts.map((amt) => (
            <button
              key={amt}
              onClick={() => handleSelect(amt)}
              className={`
                py-3 rounded-xl text-lg font-medium transition
                ${selected === amt
                  ? "bg-green-500 text-black"
                  : "bg-neutral-800 text-white hover:bg-neutral-700"}
              `}
            >
              ${amt}
            </button>
          ))}

          {/* Botón custom */}
          <button
            onClick={() => handleSelect("custom")}
            className={`
              py-3 rounded-xl text-2xl font-medium transition
              ${selected === "custom"
                ? "bg-green-500 text-black"
                : "bg-neutral-800 text-white hover:bg-neutral-700"}
            `}
          >
            …
          </button>
        </div>

        <button
          onClick={handleContinue}
          className="w-full bg-green-500 py-3 rounded-full text-black text-lg font-semibold"
        >
          Continue
        </button>
      </motion.div>
    </div>
  );
}
