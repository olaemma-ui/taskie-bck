"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Search, MessageSquare, Bell, X} from "lucide-react"
import Link from "next/link"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../../packages/ui/components/ui/avatar"
import { Button } from "../../_components/ui/button"
import { Card, CardContent } from "../../_components/ui/card"
import { Input } from "../../_components/ui/input"
import { MobileSidebar } from "../../../../../packages/ui/src/mobile-sidebar"
import { useState } from "react"
import { Header } from "../../_components/header"
import { Sidebar } from "../../../../../packages/ui/components/sidebar"

const notifications = [
  {
    id: 1,
    icon: "🔔",
    title: "New role posted: Operations Manager (Remote)",
    time: "10:17 AM",
    action: "View Job",
    actionLink: "/jobs/1",
  },
  {
    id: 2,
    icon: "🔔",
    title: "Your application to Product Ops Associate is under review",
    time: "10:17 AM",
    action: "View Application",
    actionLink: "/applications/1",
  },
  {
    id: 3,
    icon: "🔔",
    title: "Congrats! You've been shortlisted for Business Ops Consultant",
    time: "10:17 AM",
    action: "View Details",
    actionLink: "/applications/2",
  },
]

export default function NotificationsPage() {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden lg:block!" />

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />


      <div className="flex-1 lg:ml-64">
        {/* Header */}
        <Header title="Notifications" onMenuClick={() => setIsMobileSidebarOpen(true)} />

        {/* Main Content */}
        <main className="p-4 lg:p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto space-y-4"
          >
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
              >
                <Card className="bg-[#F5F7FA] rounded-3xl shadow-none border border-black/4 transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <Bell className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 mb-1">{notification.title}</h3>
                          <p className="text-sm text-gray-500 mb-3">{notification.time}</p>
                          <Link href={notification.actionLink}>
                            <Button variant="link" className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium">
                              {notification.action}
                            </Button>
                          </Link>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="text-gray-400 hover:text-gray-600 flex-shrink-0">
                        <X className="h-6 w-6" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
