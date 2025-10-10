"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"


export function JobApplicationsOpportunities() {
  const applications = [
    { role: "UX Designer", status: "Under Review", statusColor: "bg-orange-100 text-orange-700" },
    { role: "Product Designer", status: "Shortlisted", statusColor: "bg-blue-100 text-blue-700" },
    { role: "Mobile UI Specialist", status: "Interview Scheduled", statusColor: "bg-green-100 text-green-700" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Job Applications & Opportunities</h3>

      <div className="space-y-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sky-500 font-medium">Active Applications:</span>
            <span className="font-semibold text-gray-900">3 Ongoing</span>
          </div>

          <div className="space-y-3">
            {applications.map((app, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <span className="text-sm text-gray-900">{app.role}</span>
                  <span className="text-sm text-gray-500">-</span>
                  <Badge className={`text-xs ${app.statusColor} border-0`}>{app.status}</Badge>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-sky-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <span className="font-medium">Interview Scheduled:</span> Sept 20, 2025 - 3:00 PM -
              <span className="text-sky-600 ml-1 cursor-pointer hover:underline">( Meeting Link )</span>
            </p>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sky-500 font-medium">Active Contract:</span>
            <span className="font-semibold text-gray-900">1 Active Contract</span>
          </div>
        </div>

        <Button className="w-full bg-sky-500 hover:bg-sky-600 text-white">Browse Jobs</Button>
      </div>
    </motion.div>
  )
}
