import { useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Check } from "lucide-react"
import { useBalance } from "../context/BalanceContext"

export default function SendSuccess() {
  const navigate = useNavigate()
  const location = useLocation()
  const { amount, to } = location.state

  const { subtractMoney } = useBalance()

  useEffect(() => {
    subtractMoney(amount)   // ← YA NO se duplica
  }, [])

  return (
    <div className="h-screen bg-black text-white flex flex-col justify-between p-6">
      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center mb-6">
          <Check size={32} className="text-white" />
        </div>

        <h2 className="text-2xl font-semibold text-center">
          You sent ${amount} to {to}
        </h2>
      </div>

      <button
        onClick={() => navigate("/")}
        className="w-full py-4 bg-green-500 text-black rounded-full text-lg font-semibold"
      >
        Done
      </button>
    </div>
  )
}
