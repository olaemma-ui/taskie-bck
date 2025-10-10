"use client"

import { motion } from "framer-motion"
import {
  ArrowLeft,
  Search,
  MessageSquare,
  Bell,
  // Bookmark,
  Share2,
  TrendingUp,
  MapPin,
  Briefcase,
  DollarSign,
  LineChart,
} from "lucide-react";

import Link from "next/link"
import { Sidebar } from "../../../../../../packages/ui/components/sidebar";
import { Input } from "../../../_components/ui/input";
import { Button } from "../../../_components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../../packages/ui/components/ui/avatar";
import { Header } from "../../../_components/header";
import { useState } from "react";
import { MobileSidebar } from "../../../../../../packages/ui/src/mobile-sidebar";
import { IoBriefcaseOutline } from "react-icons/io5";
import { Bookmark, MoneyBag } from "@solar-icons/react";

export default function JobDetailsPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden lg:block!" />

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

      <div className="flex-1">

        {/* Main Content */}
        <main className="flex-1 flex flex-col md:ml-64">
          {/* Header */}
          <Header title="Job Details" onMenuClick={() => setIsMobileSidebarOpen(true)} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#F5F7FA] rounded-3xl p-4 md:p-6 md:m-8 m-2 shadow-none border border-black/4">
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
                <div className="md:visible hidden"><ApplyNow /></div>
              </div>

              {/* Job Stats */}
              <div className="md:bg-white md:border md:border-black/5 rounded-3xl flex flex-col md:flex-row md:justify-around p-2 gap-4">
                <div className="md:p-4 md:border-r md:border-black/5">
                  <div className="flex items-start
                  `  gap-4">
                    <LineChart className="h-5 w-5 text-blue-600" />
                    <div className="">
                      <span className="text-sm text-gray-600">Experience Level</span>
                      <p className="font-semibold text-gray-900">Expert</p>
                    </div>
                  </div>
                </div>
                <div className="md:p-4 md:border-r md:border-black/5">
                  <div className="flex items-start
                  `  gap-4">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <div className="">
                      <span className="text-sm text-gray-600">Work Type</span>
                      <p className="font-semibold text-gray-900">Remote</p>
                    </div>
                  </div>
                </div>
                <div className="md:p-4 md:border-r md:border-black/5">
                  <div className="flex items-start
                  `  gap-4">
                    <IoBriefcaseOutline className="h-5 w-5 text-blue-600" />
                    <div className="">
                      <span className="text-sm text-gray-600">Employment Type</span>
                      <p className="font-semibold text-gray-900">Full - Time</p>
                    </div>
                  </div>
                </div>
                <div className="md:p-4">
                  <div className="flex items-start
                  `  gap-4">
                    <MoneyBag className="h-5 w-5 text-blue-600" />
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

            {/* Required Skills */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Required Skills & Tools</h2>
              <ul className="space-y-2 text-gray-600">
                <li>• Required Skills & Tools</li>
                <li>• Asana</li>
                <li>• Notion</li>
                <li>• Reporting</li>
                <li>• Business Ops Strategy</li>
              </ul>
            </div>

            {/* Engagement Details */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Engagement</h2>
              <div className="grid grid-cols-1 md:grid-cols-3! md:gap-4 gap-2 text-sm">
                <div className="flex gap-2 items-center">
                  <span className="font-bold text-gray-600">Duration:</span>
                  <p className="text-gray-900">3 months</p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold text-gray-600">Hour/week:</span>
                  <p className="text-gray-900">20 hours/week</p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="font-bold  text-gray-600">Expected Start Date:</span>
                  <p className="text-gray-900">20 Jan, 2027</p>
                </div>
              </div>
            </div>

            {/* Company Info */}
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About the Company</h2>
              <p className="text-gray-600 leading-relaxed">
                SaaS startup in the HR tech industry, helping companies automate onboarding and compliance.
              </p>
            </div>

            {/* Why Join */}
            <div className="">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Why Join This Project</h2>
              <p className="text-gray-600 leading-relaxed">
                Opportunity to work with a high-growth team, flexible hours, and impactful role in shaping internal
                operations.
              </p>
            </div>
            <div className="visible md:hidden mt-5"><ApplyNow /></div>
          </motion.div>
        </main>
      </div>
    </div>
  )
}



const ApplyNow = () => {
  return (<>
    <div className="flex items-center gap-2">
      <Button className="bg-blue-500 hover:opacity-95 transition-all px-6 py-5 text-white rounded-full shadow-none">Apply Now</Button>
      <Button className="bg-white border border-black/4 shadow-none rounded-full py-5!" size="sm">
        <Bookmark className="h-6 w-6 text-black" />
      </Button>
      <Button className="bg-white border border-black/4 shadow-none rounded-full py-5!" size="sm">
        <Share2 className="h-6 w-6 text-black" />
      </Button>
    </div>
  </>);
}