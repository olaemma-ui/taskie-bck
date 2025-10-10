"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"

export function PerformanceInsightCard() {
  return (
    <motion.div
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
      whileHover={{ y: -2, }}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Insight</h3>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="text-center">
          <Badge className="bg-sky-100 rounded-full text-sky-800 text-xs px-2 py-1 mb-1">Profile views</Badge>
          <div className="text-lg font-bold text-gray-900">54</div>
          <div className="text-xs text-gray-500">reviews</div>
        </div>

        <div className="text-center">
          <Badge className="bg-green-100 rounded-full text-green-800 text-xs px-2 py-1 mb-1">Contracts</Badge>
          <div className="text-lg font-bold text-gray-900">03</div>
        </div>

        <div className="text-center">
          <Badge className="bg-blue-100 rounded-full text-blue-800 text-xs px-2 py-1 mb-1">Interviews</Badge>
          <div className="text-lg font-bold text-gray-900">01</div>
        </div>

        <div className="text-center">
          <Badge className="bg-purple-100 rounded-full text-purple-800 text-xs px-2 py-1 mb-1">Success Score</Badge>
          <div className="text-lg font-bold text-gray-900">72/100</div>
        </div>
      </div>

      {/* Progress Message */}
      <div className="text-xs text-gray-700 text-center">
        You have been shortlisted 3 times this month - Great Progress!
      </div>
    </motion.div>
  )
}
