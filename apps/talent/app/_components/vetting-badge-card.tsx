"use client"

import { motion } from "framer-motion"
import { Award, Info, LucideBriefcaseBusiness, LucideVerified } from "lucide-react"
import { Button } from "./ui/button"
import { CgAwards } from "react-icons/cg"
import { Card2, SliderHorizontal } from "@solar-icons/react"

export function VettingBadgeCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-[#F5F7FA] rounded-3xl p-6 shadow-none border border-black/4 h-full"
    >
      <div className="flex flex-col items-center justify-center text-center space-y-4 h-full">
        <div className="w-16 h-16 md:w-22 md:h-22 bg-sky-100 rounded-3xl flex items-center justify-center">
          <LucideVerified className="w-8 h-8 md:w-10 md:h-10 text-sky-500" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900">Vetting Badge Status</h3>
          <div className="mt-2">
            <span className="inline-block bg-white text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
              Level 2
            </span>
          </div>
        </div>

        <div className="w-full space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button className="rounded-full shadow-none min-w-[150px] bg-sky-500 hover:bg-sky-600 text-white text-xs flex gap-2 items-center px-6!">
              <LucideBriefcaseBusiness /> <span>Apply for Jobs</span>
            </Button>
            <Button className="rounded-full shadow-none min-w-[150px] text-white bg-[#003E6B] text-xs flex gap-2 items-center px-6!">
              <SliderHorizontal />
              <span>
                Request Re-vetting
              </span>
            </Button>
            <Button className="rounded-full shadow-none min-w-[150px] bg-green-500 hover:bg-green-600 text-white text-xs flex gap-2 items-center px-6!">
              <Card2 />
              <span>
                Update Profile
              </span>
            </Button>
          </div>

          <div className="flex items-center gap-2 text-xs text-sky-600 text-center  w-full justify-center p-2 rounded-lg">
            <Info className="w-4 h-4" />
            <span>Re-vetting available in 10 days</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
