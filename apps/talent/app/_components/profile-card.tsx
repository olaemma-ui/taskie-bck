"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Button } from "./ui/button"
import { Progress } from "./ui/progress"
import { Avatar, AvatarImage } from "../../../../packages/ui/components/ui/avatar"

export function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-[#F5F7FA] rounded-3xl p-4 md:p-6 shadow-none border border-black/4"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <Avatar className="w-[80px] h-[80px]">
            <AvatarImage className="w-[300px]" src={"/tsk-image.png"} />
          </Avatar>
        </div>

        <div>
          <h3 className="text-md font-semibold text-gray-900">Johnson Ringingbell</h3>
          <p className="text-gray-600 text-xs">Senior Backend Developer</p>
        </div>

        <div className="bg-white w-full rounded-3xl md:p-6 p-4">
          <div className="w-full space-y-3">
            <div className="flex flex-col justify-between items-start text-sm">
              <span className="text-gray-600 font-medium">Complete your profile</span>
              <p className="text-xs text-left text-gray-500">Completing profiles increases more opportunities</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  className="bg-sky-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: "80%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </div>
              <span className="font-semibold text-gray-900">80%</span>
            </div>
          </div>

          <Button className="w-full bg-sky-500 hover:bg-sky-600 mt-5 text-white rounded-full">Complete Profile</Button>
        </div>
      </div>
    </motion.div>
  )
}
