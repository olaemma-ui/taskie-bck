"use client"

import { motion } from "framer-motion"
import { BookOpen, Search, TrendingUp, Users } from "lucide-react"

export function LearningResourcesCard() {
  return (
    <motion.div
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
      whileHover={{ y: -2, }}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning & Resources</h3>

      {/* Resource Links */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-sky-100 rounded-lg flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-sky-600" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900">Resume Tips for Designers</div>
          </div>
          <Search className="w-4 h-4 text-gray-400" />
        </div>

        <div className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors">
          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
            <Users className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-900">Interview Prep Guide</div>
          </div>
          <Search className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Additional Resources */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-xs text-sky-600 hover:text-sky-700 cursor-pointer">
          <TrendingUp className="w-3 h-3" />
          <span>Improve Your Vetting Level</span>
        </div>

        <div className="flex items-center space-x-2 text-xs text-green-600 hover:text-green-700 cursor-pointer">
          <BookOpen className="w-3 h-3" />
          <span>Growth Resource Hub</span>
        </div>
      </div>
    </motion.div>
  )
}
