import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { Shield } from "lucide-react"

export default function VerifyIdentity() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-end pb-0">
      <motion.div
        initial={{ y: 300 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.25 }}
        className="bg-neutral-900 w-full rounded-t-3xl p-6 pb-10"
      >
        {/* Close button */}
        <button
          className="absolute right-6 top-4 text-gray-400"
          onClick={() => navigate(-1)}
        >
          ✕
        </button>

        {/* Icon */}
        <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center mb-4">
          <Shield size={30} className="text-white" />
        </div>

        <h2 className="text-2xl font-semibold mb-3">
          You need to verify your identity to continue
        </h2>

        <p className="text-gray-400 mb-4 leading-relaxed">
          We need to make sure you're really you. It should only take a few minutes and helps
          keep Cash App and your account safe.
        </p>

        <p className="text-gray-400 mb-6 leading-relaxed">
          All personal information you provide is encrypted for your protection.
        </p>

        {/* Legal text */}
        <p className="text-gray-500 text-xs leading-relaxed mb-6">
          By selecting Continue, you agree to the identity verification process. Your
          e-signature holds the same legal validity as a handwritten signature.
        </p>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 py-3 rounded-full bg-neutral-800 text-white font-medium">
            Learn more
          </button>

          <button
            onClick={() => navigate("/verify-ssn")}
            className="flex-1 py-3 rounded-full bg-green-500 text-black font-semibold"
          >
            Continue
          </button>
        </div>
      </motion.div>
    </div>
  )
}
