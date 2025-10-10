"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Search, MessageSquare, Bell, ChevronLeft, ChevronRight, Badge } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Sidebar } from "../../../../../packages/ui/components/sidebar"
import { Button } from "../../_components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../packages/ui/components/ui/avatar"
import { Input } from "../../_components/ui/input"

const statusFilters = [
  { label: "All", value: "all", active: true },
  { label: "Submitted", value: "submitted" },
  { label: "Under Review", value: "under-review" },
  { label: "Interview Stage", value: "interview" },
  { label: "Under Review", value: "under-review-2" },
  { label: "Under Review", value: "under-review-3" },
]

const applications = [
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Submitted",
    statusColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Under Review",
    statusColor: "bg-yellow-100 text-yellow-700 border-yellow-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Interview Stage",
    statusColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Matched",
    statusColor: "bg-green-100 text-green-700 border-green-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Rejected",
    statusColor: "bg-red-100 text-red-700 border-red-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Interview Stage",
    statusColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Matched",
    statusColor: "bg-green-100 text-green-700 border-green-200",
  },
  {
    id: "#12345678",
    dateApplied: "28 August, 2025 - 08:30 AM",
    jobTitle: "Business Ops Manager",
    status: "Submitted",
    statusColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
]

export default function ApplicationsPage() {
  const [activeFilter, setActiveFilter] = useState("all")

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <div className="hidden lg:flex items-center gap-2">
                <Link href="/">
                  <Button variant="ghost" size="sm">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </Link>
                <h1 className="text-xl font-semibold text-gray-900">Applications</h1>
              </div>
              <h1 className="text-xl font-semibold text-gray-900 lg:hidden">Applications</h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input placeholder="Search something here..." className="pl-10 w-80 bg-gray-50 border-gray-200" />
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="relative">
                  <MessageSquare className="h-5 w-5 text-gray-600" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full"></span>
                </Button>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5 text-gray-600" />
                  <span className="absolute -top-1 -right-1 h-3 w-3 bg-blue-500 rounded-full"></span>
                </Button>
                <div className="flex items-center gap-2 ml-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/professional-headshot.png" />
                    <AvatarFallback>UN</AvatarFallback>
                  </Avatar>
                  <div className="hidden sm:block">
                    <p className="text-sm font-medium text-gray-900">User Name</p>
                    <p className="text-xs text-gray-500">Profile</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="p-4 lg:p-8">
          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <div className="flex items-center gap-2 overflow-x-auto">
              {statusFilters.map((filter, index) => (
                <motion.button
                  key={filter.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeFilter === filter.value
                      ? "bg-blue-600 text-white"
                      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                  }`}
                >
                  {filter.label}
                </motion.button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="hidden sm:flex bg-transparent">
                <span className="mr-2">≡</span>
                Newest
                <ChevronLeft className="h-4 w-4 ml-1 rotate-90" />
              </Button>
            </div>
          </motion.div>

          {/* Applications Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden"
          >
            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-700">
              <div>ID</div>
              <div>Date Applied</div>
              <div>Job Title</div>
              <div>Status</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200">
              {applications.map((application, index) => (
                <motion.div
                  key={`${application.id}-${index}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="grid grid-cols-4 gap-4 p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="text-sm text-gray-900 font-medium">{application.id}</div>
                  <div className="text-sm text-gray-600">{application.dateApplied}</div>
                  <div className="text-sm text-gray-900">{application.jobTitle}</div>
                  <div>
                    <Badge className={`${application.statusColor} border`}>{application.status}</Badge>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Pagination */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center justify-center gap-2 mt-6"
          >
            <Button variant="ghost" size="sm" className="text-blue-600">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                1
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                2
              </Button>
              <Button size="sm" className="w-8 h-8 p-0 bg-blue-600 text-white">
                3
              </Button>
              <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                4
              </Button>
            </div>
            <Button variant="ghost" size="sm" className="text-blue-600">
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
