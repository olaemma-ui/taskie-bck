"use client"

import { motion } from "framer-motion"
import { Badge } from "./ui/badge"



export function ActivityTimeline() {
  const activities = [
    {
      date: "28 August, 2025 - 08:30 AM",
      description: "Applied for UX Designer.",
      status: "Pending",
      statusColor: "bg-orange-100 text-orange-700 border-orange-200",
    },
    {
      date: "28 August, 2025 - 08:30 AM",
      description: "Admin approved your ID verification.",
      status: "Approved",
      statusColor: "bg-green-100 text-green-700 border-green-200",
    },
    {
      date: "28 August, 2025 - 08:30 AM",
      description: "Requested vetting for profile.",
      status: "Completed",
      statusColor: "bg-blue-100 text-blue-700 border-blue-200",
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
    >
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Activity Timeline</h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Date</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Description</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((activity, index) => (
              <tr key={index} className="border-b border-gray-50 last:border-0">
                <td className="py-4 px-4 text-sm text-gray-900">{activity.date}</td>
                <td className="py-4 px-4 text-sm text-gray-900">{activity.description}</td>
                <td className="py-4 px-4">
                  <Badge className={`text-xs ${activity.statusColor}`}>{activity.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}
