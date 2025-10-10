"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Search, MessageSquare, Bell, Bookmark, } from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../packages/ui/components/ui/avatar"
import { Button } from "../../_components/ui/button"
import { Card, CardContent } from "../../_components/ui/card"
import { Input } from "../../_components/ui/input"
import { Badge } from "../../_components/ui/badge"
import { Header } from "../../_components/header"
import { MobileSidebar } from "../../../../../packages/ui/src/mobile-sidebar"
import { Sidebar } from "../../../../../packages/ui/components/sidebar"
import { useState } from "react"
import { JobCard } from "../../_components/job-card"

const savedJobs = [
  {
    id: 1,
    title: "Business Ops Manager",
    postedDate: "3 days ago",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...",
    location: "Remote",
    type: "Full - Time",
    duration: "1 Month",
    salary: "$2,500",
  },
  {
    id: 2,
    title: "Business Ops Manager",
    postedDate: "3 days ago",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...",
    location: "Remote",
    type: "Full - Time",
    duration: "1 Month",
    salary: "$2,500",
  },
  {
    id: 3,
    title: "Business Ops Manager",
    postedDate: "3 days ago",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...",
    location: "Remote",
    type: "Full - Time",
    duration: "1 Month",
    salary: "$2,500",
  },
  {
    id: 4,
    title: "Business Ops Manager",
    postedDate: "3 days ago",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat...",
    location: "Remote",
    type: "Full - Time",
    duration: "1 Month",
    salary: "$2,500",
  },
]

export default function SavedJobsPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden lg:block!" />

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />


      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <Header title="Apply Now" onMenuClick={() => setIsMobileSidebarOpen(true)} />

        {/* Main Content */}
        <main className="p-4 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2! gap-6"
          >
            {savedJobs.map((job, index) => (
              <JobCard
                key={job.id}
                title={job.title}
                postedDate={job.postedDate}
                description={job.description}
                location={job.location}
                type={job.type}
                duration={job.duration}
                salary={job.salary}
                onDetails={() => (window.location.href = `/dashboard/jobs/${job.id}`)}
                onApply={() => (window.location.href = `/dashboard/jobs/${job.id}/apply`)}
              />
            ))}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
