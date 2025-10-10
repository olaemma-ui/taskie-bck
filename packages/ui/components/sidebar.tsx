"use client"


import { LayoutDashboard, Search, Users, FileText, CreditCard, HelpCircle, Bell, Bookmark } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "../lib/utils"
// import { cn } from '../../lib/utils';

interface SidebarProps {
  className?: string
}

const navigationItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: Search, label: "Jobs", href: "/dashboard/jobs" },
  { icon: Bell, label: "Notifications", href: "/dashboard/notifications" },
  { icon: Bookmark, label: "Saved Jobs", href: "/dashboard/saved" },
  { icon: FileText, label: "Applications", href: "/dashboard/applications" },
  { icon: Users, label: "Team", href: "/dashboard/team" },
  { icon: CreditCard, label: "Payments", href: "/dashboard/payments" },
  { icon: HelpCircle, label: "Help Center", href: "/dashboard/help" },
]

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname()

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={cn("fixed left-0 top-0 h-full w-64 bg-red-600 bg-gradient-to-br from-[#009FD9] to-[#003E6B] text-white flex flex-col z-30", className)}
    >
      {/* Logo */}
      <div className="p-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold"
        >
          taskive
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-6">
        <ul className="space-y-2">
          {navigationItems.map((item, index) => {
            const lastIndex = item.href.split('/').length - 1;
                  const isActive = (pathname === "/dashboard" && item.href === '/dashboard') || pathname.replace('/dashboard', '')?.includes(item.href.split('/')[lastIndex] ?? '')

            return (
              <motion.li
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-colors",
                      isActive
                        ? "bg-white text-sky-600 font-medium shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white",
                    )}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              </motion.li>
            )
          })}
        </ul>
      </nav>
    </motion.div>
  )
}
