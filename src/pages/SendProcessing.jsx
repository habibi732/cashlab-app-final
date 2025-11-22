import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useBalance } from "../context/BalanceContext";
import { getOrCreateUser } from "../service/userService";
import { saveTransaction } from "../service/transactionService";

export default function SendProcessing() {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, to } = location.state;

  const cleanTo = to.replace("$", "");
  const { subtractMoney } = useBalance();

  useEffect(() => {
    async function processSend() {
      await subtractMoney(amount);

      const recipient = await getOrCreateUser(cleanTo); // 🔹 Avatar único garantizado

      await saveTransaction({
        from: "mainUser",
        to: recipient.cashtag,
        amount,
        userName: recipient.name,
        avatar: recipient.avatar, // 🔹 Avatar consistente
      });

      setTimeout(() => {
        navigate("/send-success", { state: { amount, to } });
      }, 600);
    }

    processSend();
  }, []);

  return (
    <div className="h-screen bg-black text-white flex flex-col justify-center items-center">
      <div className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-6 text-lg text-gray-300">Processing…</p>
    </div>
  );
}
