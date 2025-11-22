import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { useBalance } from "../context/BalanceContext";
import { getOrCreateUser } from "../service/userService";
import { getTransactions } from "../service/transactionService";

// 🔹 Formateo universal de fecha
const formatDate = (date) => {
  if (!date) return "Unknown date";
  if (typeof date.toDate === "function") return date.toDate().toLocaleString();
  return new Date(date).toLocaleString();
};

export default function Send() {
  const navigate = useNavigate();
  const location = useLocation();
  const { balance } = useBalance();

  const [amount, setAmount] = useState(0);
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");

  const [suggested, setSuggested] = useState([]);
  const [recentTxs, setRecentTxs] = useState([]);
  const [toError, setToError] = useState("");
  const [amountError, setAmountError] = useState("");

  useEffect(() => {
    if (location.state?.amount) setAmount(location.state.amount);
  }, [location.state]);

  // 🔹 Cargar últimas 3 transacciones
  useEffect(() => {
    async function loadRecent() {
      const items = await getTransactions();
      setRecentTxs(items.slice(0, 3)); // Solo las 3 más recientes
    }
    loadRecent();
  }, []);

  const handleToChange = (e) => {
    const v = e.target.value;
    setTo(v);
    if (v.length > 0 && !v.startsWith("$")) return setToError('Username must start with "$"');
    setToError("");
  };

  // Buscar o crear usuario mientras escribe
  useEffect(() => {
    const run = async () => {
      if (!to.startsWith("$") || to.length < 2) {
        setSuggested([]);
        return;
      }
      const user = await getOrCreateUser(to);
      setSuggested([user]);
    };
    run();
  }, [to]);

  const handlePay = () => {
    setAmountError("");
    if (!to.startsWith("$")) return setToError('Username must start with "$"');
    if (amount > balance) return setAmountError("Insufficient balance");

    navigate("/send-processing", { state: { amount, to } });
  };

  return (
    <div className="min-h-screen bg-black text-white p-5 flex flex-col">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <button onClick={() => navigate(-1)} className="text-gray-400 text-xl">✕</button>
        <div className="text-3xl font-semibold">${amount}</div>
        <button
          onClick={handlePay}
          className="bg-cashgreen text-black px-4 py-1 rounded-full font-semibold"
        >
          Pay
        </button>
      </div>

      {/* Campo To */}
      <div className="bg-neutral-900 rounded-2xl p-3 mb-2">
        <label className="text-gray-400 text-sm">To</label>
        <input
          type="text"
          placeholder="$Cashtag"
          value={to}
          onChange={handleToChange}
          className="w-full bg-transparent text-white focus:outline-none mt-1"
        />
        {toError && <p className="text-red-500 text-sm mt-1">{toError}</p>}
      </div>

      {/* Campo For */}
      <div className="bg-neutral-900 rounded-2xl p-3 mb-4">
        <label className="text-gray-400 text-sm">For</label>
        <input
          type="text"
          placeholder="Add a note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full bg-transparent text-white focus:outline-none mt-1"
        />
      </div>

      {/* Balance */}
      <div className="bg-neutral-900 rounded-2xl p-3 mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign size={18} className="text-cashgreen" />
          <div>
            <div className="text-sm text-gray-400">Cash balance</div>
            <div className="text-white font-medium">${balance?.toFixed(2) ?? 0}</div>
          </div>
        </div>
      </div>

      {amountError && <p className="text-red-500 text-sm mb-4">{amountError}</p>}

      {/* 🔹 Últimas 3 transacciones */}
      {recentTxs.length > 0 && (
        <div className="mb-4">
          <div className="text-gray-400 text-sm mb-2">Recent Transactions</div>
          <div className="space-y-2">
            {recentTxs.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between bg-neutral-900 p-3 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <img src={t.avatar} className="w-6 h-6 rounded-full" alt="avatar"/>
                  <div>
                    <div className="text-white font-medium">{t.userName}</div>
                    <div className="text-gray-400 text-xs">{formatDate(t.date)}</div>
                  </div>
                </div>
                <div className="font-bold text-green-400">-${t.amount}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Suggested Users */}
      {suggested.length > 0 && (
        <div>
          <div className="text-gray-400 text-sm mb-2">Suggested</div>
          <div className="space-y-2">
            {suggested.map((s) => (
              <motion.div
                key={s.cashtag}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-between bg-neutral-900 p-3 rounded-xl cursor-pointer"
                onClick={() => setTo("$" + s.cashtag)}
              >
                <div className="flex items-center gap-3">
                  <img src={s.avatar} className="w-6 h-6 rounded-full" alt="avatar"/>
                  <div>
                    <div className="text-white font-medium">{s.name}</div>
                    <div className="text-gray-400 text-sm">${s.cashtag}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
