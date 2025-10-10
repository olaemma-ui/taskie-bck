"use client"

import { motion } from "framer-motion"
import { Search, MessageSquare, Bell, Filter } from "lucide-react"
import { useState } from "react"
import { Sidebar } from "../../../../../packages/ui/components/sidebar"
import { FilterModal } from "../../_components/filter-modal"
import { JobCard } from "../../_components/job-card"
import { StatsCards } from "../../_components/stats-cards"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../packages/ui/components/ui/avatar"
import { Button } from "../../_components/ui/button"
import { Input } from "../../_components/ui/input"
import { MobileSidebar } from "../../../../../packages/ui/src/mobile-sidebar"
import { Header } from "../../_components/header"

const jobsData = [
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

export default function JobsPage() {
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar className="hidden md:block" />
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

      <div className="flex-1 md:ml-64">
        {/* Header */}
       <Header title="Jobs" />

        {/* Main Content */}
        <main className="p-4 lg:p-8 space-y-6">
          {/* Stats Cards */}
          <StatsCards />

          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center flex-row gap-3 sm:gap-4"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by title, company or job keyword..."
                className="pl-10! focus:outline-none! placeholder:text-sm pb-2! rounded-full shadow-none bg-white border-gray-200 md:h-12 h-10"
              />
            </div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                onClick={() => setIsFilterModalOpen(true)}
                className="rounded-full bg-sky-500 hover:bg-sky-600 px-4! text-white md:px-8!  md:h-12 h-10 gap-2"
              >
                <Filter className="md:w-4 md:h-4 w-2.5 h-2.5" />
                Filter
              </Button>
            </motion.div>
          </motion.div>

          {/* Job Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            {jobsData.map((job, index) => (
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

      {/* Filter Modal */}
      <FilterModal isOpen={isFilterModalOpen} onClose={() => setIsFilterModalOpen(false)} />
    </div>
  )
}
