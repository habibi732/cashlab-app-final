import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function LoadingAddMoney() {
  const navigate = useNavigate();
  const location = useLocation();
  const amount = location.state?.amount;

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/success-add-money", { state: { amount } });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen bg-black text-white flex justify-center items-center">
      <div className="animate-spin h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full"></div>
    </div>
  );
}
