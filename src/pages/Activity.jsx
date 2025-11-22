import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTransactions } from "../service/transactionService";

// 🔹 Formateo universal de fecha
const formatDate = (date) => {
  if (!date) return "Unknown date";

  if (typeof date.toDate === "function") {
    return date.toDate().toLocaleString(); // Timestamp de Firebase
  }

  return new Date(date).toLocaleString(); // Número (Date.now())
};

export default function Activity() {
  const [txs, setTxs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const items = await getTransactions();
      setTxs(items);
    }
    load();
  }, []);

  return (
    <div className="p-5 text-white">
      <h2 className="text-xl font-bold mb-4">Activity</h2>

      {txs.length === 0 ? (
        <div className="text-gray-400">No transactions yet</div>
      ) : (
        txs.map((t) => (
          <div
            key={t.id}
            className="card flex justify-between items-center mb-3 cursor-pointer"
            onClick={() => navigate(`/tx/${t.id}`)}
          >
            <div className="flex items-center gap-3">
              <img src={t.avatar} className="w-10 h-10 rounded-full" alt="avatar" />

              <div>
                <div className="font-semibold">{t.userName}</div>
                <div className="text-sm text-gray-400">{formatDate(t.date)}</div>
              </div>
            </div>

            <div className="font-extrabold text-green-400">-${t.amount}</div>
          </div>
        ))
      )}
    </div>
  );
}
