import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

// 🔹 Reutilizamos formateo de fecha
const formatDate = (date) => {
  if (!date) return "Unknown date";

  if (typeof date.toDate === "function") {
    return date.toDate().toLocaleString(); // Timestamp de Firebase
  }

  return new Date(date).toLocaleString(); // Número (Date.now())
};

export default function ActivityDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tx, setTx] = useState(null);

  useEffect(() => {
    async function load() {
      const ref = doc(db, "transactions", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setTx({ id: snap.id, ...snap.data() });
      } else {
        setTx("NOT_FOUND");
      }
    }

    load();
  }, [id]);

  if (tx === null) return <div className="p-6 text-white">Loading transaction…</div>;
  if (tx === "NOT_FOUND")
    return (
      <div className="p-6 text-white text-center">
        <p className="text-red-400 font-bold mb-4">Transaction not found</p>
        <button
          onClick={() => navigate(-1)}
          className="bg-neutral-800 px-4 py-2 rounded-xl text-white"
        >
          Go Back
        </button>
      </div>
    );

  return (
    <div className="p-6 text-white">
      <button onClick={() => navigate(-1)} className="text-gray-400 mb-4 text-lg">
        ← Back
      </button>

      <div className="flex items-center gap-4 mb-6">
        <img src={tx.avatar} className="w-16 h-16 rounded-full border border-neutral-700" alt="avatar" />
        <div>
          <h2 className="text-2xl font-bold">{tx.userName}</h2>
          <p className="text-gray-400">{formatDate(tx.date)}</p>
        </div>
      </div>

      <div className="bg-neutral-900 p-5 rounded-2xl mb-6">
        <p className="text-gray-400 text-sm mb-1">Amount</p>
        <p className="text-3xl font-bold text-green-400">-${tx.amount}</p>
      </div>

      <div className="bg-neutral-900 p-5 rounded-2xl">
        <p className="text-gray-400 text-sm mb-1">Transaction ID</p>
        <p className="text-sm break-all">{tx.id}</p>
      </div>
    </div>
  );
}
