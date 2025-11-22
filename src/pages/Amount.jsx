import React, { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { useBalance } from "../context/BalanceContext"

export default function Amount() {
  const navigate = useNavigate()
  const { balance } = useBalance()
  const [amount, setAmount] = useState("0")

  const handleKey = (val) => {
    if (val === "del") {
      setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"))
    } else if (val === "." && amount.includes(".")) {
      return
    } else {
      setAmount((prev) => {
        if (prev === "0") return val
        return prev + val
      })
    }
  }

  const handlePay = () => {
    const amt = parseFloat(amount)

    if (amt <= 0) return

    if (amt > balance) {
      alert("You do not have enough balance.")
      return
    }

    navigate("/send", {
      state: { amount: amt, mode: "pay" }
    })
  }

  const handleRequest = () => {
    const amt = parseFloat(amount)
    if (amt <= 0) return

    navigate("/send", {
      state: { amount: amt, mode: "request" }
    })
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-black text-white py-8 px-6">

      {/* Monto animado */}
      <div className="flex justify-center mt-16 h-24 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={amount}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="text-6xl font-semibold tracking-wide"
          >
            ${amount}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Teclado numérico */}
      <div className="grid grid-cols-3 gap-6 text-3xl mt-8">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, ".", 0, "del"].map((key) => (
          <button
            key={key}
            onClick={() => handleKey(key === "del" ? "del" : key.toString())}
            className="text-white hover:text-green-400 transition text-center"
          >
            {key === "del" ? "⌫" : key}
          </button>
        ))}
      </div>

      {/* Botones */}
      <div className="flex justify-between w-full mb-8 mt-8 space-x-4">
        <button
          onClick={handleRequest}
          className="flex-1 bg-neutral-900 py-3 rounded-full text-lg font-medium hover:bg-neutral-800 transition"
        >
          Request
        </button>

        <button
          onClick={handlePay}
          className="flex-1 bg-green-500 py-3 rounded-full text-lg font-medium text-black hover:bg-green-400 transition"
        >
          Pay
        </button>
      </div>

      {/* Balance */}
      <div className="text-neutral-500 text-sm text-center">
        Balance: ${balance.toFixed(2)}
      </div>
    </div>
  )
}
