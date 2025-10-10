"use client"


import { LayoutDashboard, Search, Users, FileText, CreditCard, HelpCircle, X, Bell, Bookmark } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "../lib/utils"

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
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

export function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const pathname = usePathname()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-72 bg-gradient-to-br from-[#009FD9] to-[#003E6B] text-white flex flex-col z-50 lg:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6">
              <div className="text-2xl font-bold">taskive</div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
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
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link href={item.href}>
                        <div
                          className={cn(
                            "w-full flex items-center gap-3 px-4 py-3 rounded-full text-left transition-colors",
                            isActive
                              ? "bg-white text-sky-600 font-medium shadow-sm"
                              : "text-white/80 hover:bg-white/10 hover:text-white",
                          )}
                          onClick={onClose}
                        >
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.label}</span>
                        </div>
                      </Link>
                    </motion.li>
                  )
                })}
              </ul>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
