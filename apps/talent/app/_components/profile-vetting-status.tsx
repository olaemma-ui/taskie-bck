"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "./ui/button"

export function ProfileVettingStatus() {
  const vettingItems = [
    { label: "Identity Verified", checked: true },
    { label: "Experience Verified", checked: true },
    { label: "Skills Verified", checked: true },
    { label: "Reference Checked", checked: false },
    { label: "Final Approval", checked: false },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile & Vetting Status</h3>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sky-500 font-medium">Profile Completion: 80%</span>
          </div>
          <p className="text-sm text-gray-600">Almost there! Complete your profile to reach the next level.</p>
        </div>

        <div>
          <h4 className="text-sky-500 font-medium mb-4">Vetting Progress</h4>
          <div className="space-y-3">
            {vettingItems.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    item.checked ? "bg-sky-500 border-sky-500" : "border-gray-300"
                  }`}
                >
                  {item.checked && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className={`text-sm ${item.checked ? "text-gray-900" : "text-gray-600"}`}>{item.label}</span>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-4">
            Last Vetting Decision: <span className="text-green-600 font-medium">Approved on Sept 1, 2025</span>
          </p>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 border-gray-300 text-gray-700 bg-transparent">
            Complete Profile
          </Button>
          <span className="text-xs text-gray-500 self-center">Available in 10 days</span>
        </div>
      </div>
    </motion.div>
  )
}
