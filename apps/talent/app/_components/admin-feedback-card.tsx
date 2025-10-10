"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"


export function AdminFeedbackCard() {
  return (
    <motion.div
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
      whileHover={{ y: -2, }}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Admin Feedback / Notifications</h3>

      {/* Notifications */}
      <div className="space-y-3 mb-6">
        <div className="flex items-start space-x-3">
          <Badge className="bg-green-100 text-green-800 text-xs px-2 py-1 mt-0.5">Settlement 1</Badge>
          <div className="flex-1">
            <p className="text-xs text-gray-700">Your ID verification was approved on Sept 1</p>
          </div>
        </div>

        <div className="flex items-start space-x-3">
          <Badge className="bg-blue-100 text-blue-800 text-xs px-2 py-1 mt-0.5">Notification 2</Badge>
          <div className="flex-1">
            <p className="text-xs text-gray-700">Interview for Product Designer Schedule for Sept 20, 3:00 PM.</p>
          </div>
        </div>
      </div>

      {/* View All Button */}
      <Button className="w-full rounded-full bg-sky-500 hover:bg-sky-600 text-white">View All Notifications</Button>
    </motion.div>
  )
}
