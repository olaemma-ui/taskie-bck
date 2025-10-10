"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "./ui/button"

export function ProfileVettingStatusCard() {
  return (
    <motion.div
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
      whileHover={{ y: -2}}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile & Vetting Status</h3>

      {/* Profile Completion */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">Profile Completion:</span>
          <span className="text-sm font-semibold text-sky-500">80%</span>
        </div>
        <div className="text-xs text-gray-500 mb-3">Almost there! Complete your profile to reach the next level.</div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-sky-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: "80%" }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </div>
      </div>

      {/* Vetting Progress */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-900 mb-3">Vetting Progress</h4>
        <div className="space-y-2 flex flex-wrap gap-2 items-start">
          {[
            { label: "Identity Verified", checked: true },
            { label: "Experience Verified", checked: true },
            { label: "Skills Verified", checked: true },
            { label: "Reference Checked", checked: false },
            { label: "Final Approval", checked: false },
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className={`w-4 h-4 border-2 flex items-center rounded-full justify-center ${
                  item.checked ? "bg-sky-500 border-sky-500" : "border-gray-300"
                }`}
              >
                {item.checked && <Check className="w-2.5 h-2.5 text-white" />}
              </div>
              <span className={`text-xs ${item.checked ? "text-gray-900" : "text-gray-500"}`}>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-gray-500 mt-3">
          Last Vetting Decision: <span className="text-green-600 font-medium">Approved on Sept 1, 2025</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button className="w-full rounded-full shadow-none bg-gray-400 hover:bg-gray-500 text-white">Complete Profile</Button>
        <div className="text-xs text-center text-gray-500">Available in 10 days</div>
      </div>
    </motion.div>
  )
}
