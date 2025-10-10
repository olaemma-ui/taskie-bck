"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Briefcase, FileText, Users, Bookmark } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  color: string
  index: number
}

function StatsCard({ title, value, icon, color, index }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={`${color} rounded-2xl p-4 sm:p-6 text-white relative overflow-hidden`}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-20">
        <div className="w-full h-full rounded-full bg-white/20 transform translate-x-6 -translate-y-6"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm sm:text-base font-medium opacity-90">{title}</h3>
          <motion.div whileHover={{ rotate: 10 }} className="p-2 bg-white/20 rounded-lg">
            {icon}
          </motion.div>
        </div>
        <motion.div
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 + index * 0.1, type: "spring" }}
          className="text-2xl sm:text-3xl font-bold"
        >
          {value}
        </motion.div>
      </div>
    </motion.div>
  )
}

export function StatsCards() {
  const stats = [
    {
      title: "Active Opportunities",
      value: "24",
      icon: <Briefcase className="w-5 h-5" />,
      color: "bg-gradient-to-br from-sky-400 to-sky-600",
    },
    {
      title: "Applications Submitted",
      value: "05",
      icon: <FileText className="w-5 h-5" />,
      color: "bg-gradient-to-br from-slate-500 to-slate-700",
    },
    {
      title: "Matches Received",
      value: "02",
      icon: <Users className="w-5 h-5" />,
      color: "bg-gradient-to-br from-green-400 to-green-600",
    },
    {
      title: "Saved Jobs",
      value: "04",
      icon: <Bookmark className="w-5 h-5" />,
      color: "bg-gradient-to-br from-green-600 to-green-800",
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
      {stats.map((stat, index) => (
        <StatsCard key={stat.title} {...stat} index={index} />
      ))}
    </div>
  )
}
