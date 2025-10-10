"use client"

import { Search, Menu, MessageSquare, Bell } from "lucide-react"
import { motion } from "framer-motion"
import { Input } from "../../../../packages/ui/src/Input"
import { Avatar, AvatarImage, AvatarFallback } from "../../../../packages/ui/components/ui/avatar"
import { Button } from "./ui/button"
import { HandShake } from "@solar-icons/react"

interface HeaderProps {
  className?: string
  onMenuClick?: () => void
  title?: string,
  showWelcomeMessage?: boolean
}

export function Header({ className, onMenuClick, title = "Dashboard", showWelcomeMessage = false }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className={`bg-white sticky top-0 z-40 pr-4 sm:px-6 py-4 flex items-center justify-between ${className}`}
    >
      {/* Left side */}
      <div className="flex items-center gap-4">
        <motion.div whileTap={{ scale: 0.95 }}>
          <Button variant="ghost" size="icon" className="lg:hidden!" onClick={onMenuClick}>
            <Menu className="w-8 h-8 text-gray-500" />
          </Button>
        </motion.div>
        <div className="flex flex-col">
          <h1 className="text-lg sm:text-xl font-semibold text-gray-900">{title}</h1>
          {/* Welcome Section */}
          {
          showWelcomeMessage && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <h1 className="text-xs text-gray-400 font-medium flex items-center">
                Welcome Back, <span className="text-sky-500 font-semibold px-1">Mustapha</span> <HandShake />
              </h1>
            </motion.div>
          )}
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-md mx-4 sm:mx-8 hidden sm:block! transition-all duration-300">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search something here..."
            className="pl-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
          />
        </motion.div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Notifications */}
        <div className="flex items-center gap-1 sm:gap-2">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative">
            <Button variant="ghost" size="icon" className="relative">
              <MessageSquare className="w-5 h-5 text-gray-600" />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"
              />
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="relative">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full"
              />
            </Button>
          </motion.div>
        </div>

        {/* User Profile */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 sm:gap-3"
        >
          <Avatar className="w-8 h-8 sm:w-10! sm:h-10!">
            <AvatarImage src="/tsk-image.png" />
            <AvatarFallback>UN</AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
            <div className="font-medium text-gray-900 text-sm">User Name</div>
            <div className="text-xs text-gray-500">Profile</div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}
