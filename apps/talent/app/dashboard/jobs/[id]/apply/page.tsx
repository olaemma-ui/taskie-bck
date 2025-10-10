"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Search,
  MessageSquare,
  Bell,
  Upload,
  X,
  Check,
  TrendingUp,
  MapPin,
  Briefcase,
  DollarSign,
  LineChart,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Sidebar } from "../../../../../../../packages/ui/components/sidebar"
import { Button } from "../../../../_components/ui/button"
import { Input } from "../../../../_components/ui/input"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../../../packages/ui/components/ui/avatar"
import { Checkbox } from "../../../../../../../packages/ui/components/ui/checkbox"
import { Textarea } from "../../../../_components/ui/textarea"
import { Badge } from "../../../../_components/ui/badge"
import { MobileSidebar } from "../../../../../../../packages/ui/src/mobile-sidebar"
import { Header } from "../../../../_components/header"
import { MoneyBag } from "@solar-icons/react"
import { IoBriefcaseOutline } from "react-icons/io5"
import { CheckRead } from "@solar-icons/react/ssr"

export default function JobApplicationPage() {
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)
  const [selectedSkills, setSelectedSkills] = useState([
    "Prototyping",
    "User Interface",
    "Animations",
    "Photography Animations",
  ])

  const availableSkills = [
    "Prototyping",
    "User Interface",
    "Animations",
    "Photography Animations",
    "React",
    "TypeScript",
    "Design Systems",
  ]

  const handleSubmit = () => {
    setShowSuccessModal(true)
  }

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
        <main className="p-4 lg:p-8!">
          <div className="grid grid-cols-1 md:grid-cols-5! gap-8 mx-auto">
            {/* Left Column - Job Details */}
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-2 rounded-3xl md:p-6 p-4 bg-[#F5F7FA]  shadow-none border border-black/4"
            >
            {/* Job Header */}
            <div className="mb-6">
              <div className="flex flex-col md:flex-row! md:items-center! justify-between gap-4 mb-6 border-b border-black/5 pb-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Fractional Business Ops Manager</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      Nigeria
                    </div>
                    <span>•</span>
                    <span>Posted: 3 days ago</span>
                  </div>
                </div>
              </div>

              {/* Job Stats */}
              <div className="flex flex-col gap-4 border-b pb-6 border-black/4">
                <div className="">
                  <div className="flex items-center
                  `  gap-4">
                    <LineChart className="h-5 w-5 text-[#009FD9]" />
                    <div className="">
                      <span className="text-sm text-gray-600">Experience Level</span>
                      <p className="font-semibold text-gray-900">Expert</p>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="flex items-center
                  `  gap-4">
                    <MapPin className="h-5 w-5 text-[#009FD9]" />
                    <div className="">
                      <span className="text-sm text-gray-600">Work Type</span>
                      <p className="font-semibold text-gray-900">Remote</p>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="flex items-center
                  `  gap-4">
                    <IoBriefcaseOutline className="h-5 w-5 text-[#009FD9]" />
                    <div className="">
                      <span className="text-sm text-gray-600">Employment Type</span>
                      <p className="font-semibold text-gray-900">Full - Time</p>
                    </div>
                  </div>
                </div>
                <div className="">
                  <div className="flex items-center
                  `  gap-4">
                    <MoneyBag className="h-5 w-5 text-[#009FD9]" />
                    <div className="flex flex-col justify-start">
                      <span className="text-sm text-gray-600">Salary</span>
                      <p className="font-semibold text-gray-900">$ 1,500/month</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
                  officia deserunt mollit anim id est laborum.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                  dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                  aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
                  officia deserunt mollit anim id est laborum.
                </p>
              </div>
            </div>
          </motion.div>

            {/* Right Column - Application Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#F5F7FA] col-span-3 rounded-3xl p-4 md:p-6 shadow-none border border-black/4"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Fill the job application.</h2>

              <div className="space-y-6">
                {/* Name and Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <Input
                      placeholder="John Afolabi"
                      readOnly
                      className="border-2 outline-none! border-dashed rounded-full md:p-6 p-4 text-black/80 border-blue-300 bg-blue-50/30"
                      defaultValue="John Afolabi"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
                    <Input
                      placeholder="3 years"
                      readOnly
                      className="border-2 outline-none! border-dashed rounded-full md:p-6 p-4 text-black/80 border-blue-300 bg-blue-50/30"
                      defaultValue="3 years"
                    />
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Skills</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="bg-blue-100 text-[#009FD9] px-6 py-2 rounded-full text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Note */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Write a short note to highlight your fit <span className="text-gray-400">(optional)</span>
                  </label>
                  <Textarea placeholder="Write here..." className="min-h-[150px] resize-none rounded-3xl shadow-none bg-white placeholder:text-black/20" />
                </div>

                {/* File Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attach case studies, work samples <span className="text-gray-400">(Optional)</span>
                  </label>
                  <div className="border-2 border-dashed border-blue-300 rounded-3xl p-8 text-center bg-white">
                    <Upload className="h-8 w-8 text-[#009FD9] mx-auto mb-2" />
                    <p className="text-gray-600 mb-1">
                      Drag or drop file here or{" "}
                      <span className="text-[#009FD9] underline cursor-pointer">choose file</span>
                    </p>
                    <p className="text-xs text-gray-400">Supports CSV, ZIP, JSON, etc.</p>
                  </div>
                </div>

                {/* Availability Checkbox */}
                <div className="flex items-center space-x-2">
                  <Checkbox id="availability" className="bg-white shadow-none" />
                  <label htmlFor="availability" className="text-sm text-gray-700">
                    I confirm my availability for this engagement.
                  </label>
                </div>

                {/* Submit Button */}
                <Button onClick={handleSubmit} className="w-full rounded-full bg-[#009FD9] text-white py-5">
                  Submit Application
                </Button>
              </div>
            </motion.div>
          </div>
        </main>
      </div>

      {/* Success Modal */}
      {showSuccessModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-8 max-w-md w-full text-center"
          >
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4"
              onClick={() => setShowSuccessModal(false)}
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckRead className="h-8 w-8 text-[#009FD9]" />
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-2">Application Successful</h3>
            <p className="text-gray-600 mb-6">
              Your application has been submitted! The Taskive team will update you once the client reviews it.
            </p>

            <Button
              onClick={() => setShowSuccessModal(false)}
              className="bg-[#009FD9] rounded-full text-white w-full"
            >
              View My Application
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
