"use client"

import { motion } from "framer-motion"
import { Button } from "./ui/button"
import { Badge } from "./ui/badge"


export function JobApplicationsOpportunitiesCard() {
  return (
    <motion.div
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
      whileHover={{ y: -2, }}
      transition={{ duration: 0.2 }}
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Applications & Opportunities</h3>

      {/* Active Applications */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-sm text-gray-600">Active Applications:</span>
          <span className="text-sm font-semibold text-sky-500">3 Ongoing</span>
        </div>

        <div className="space-y-2">
          {[
            { role: "UX Designer", status: "Under Review", color: "bg-yellow-100 text-yellow-800" },
            { role: "Product Designer", status: "Shortlisted", color: "bg-green-100 text-green-800" },
            { role: "Mobile UI Specialist", status: "Interview Scheduled", color: "bg-blue-100 text-blue-800" },
          ].map((app, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-xs text-gray-700">• {app.role}</span>
              <Badge className={`text-xs px-2 py-1 ${app.color}`}>{app.status}</Badge>
            </div>
          ))}
        </div>

        <div className="mt-3 p-2 bg-blue-50 rounded-lg">
          <div className="text-xs text-gray-700">
            Interview Scheduled: Sept 20, 2025 - 3:00 PM -
            <span className="text-sky-500 ml-1 cursor-pointer hover:underline">[ Meeting Link ]</span>
          </div>
        </div>
      </div>

      {/* Active Contract */}
      <div className="mb-6">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Active Contract:</span>
          <span className="text-sm font-semibold text-sky-500">1 Active Contract</span>
        </div>
      </div>

      {/* Browse Jobs Button */}
      <Button className="w-full bg-sky-500 rounded-full hover:bg-sky-600 text-white">Browse Jobs</Button>
    </motion.div>
  )
}
