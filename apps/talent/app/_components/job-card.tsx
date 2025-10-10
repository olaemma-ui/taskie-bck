"use client"

import { Calendar, Bookmark } from "@solar-icons/react"
import { MapPin, Clock, Briefcase, } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import { IoBriefcase } from "react-icons/io5"



interface JobCardProps {
  title: string
  postedDate: string
  description: string
  location: string
  type: string
  duration: string
  salary: string
  onDetails?: () => void
  onApply?: () => void
  isBookmarked?: boolean
  companyIcon?: string
}


export function JobCard({
  title,
  postedDate,
  description,
  location,
  type,
  duration,
  salary,
  onDetails,
  onApply,
  isBookmarked = false,
  companyIcon = "briefcase",
}: JobCardProps) {
  const [bookmarked, setBookmarked] = useState(isBookmarked)

  const handleBookmark = () => {
    setBookmarked(!bookmarked)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <Card className="p-4 rounded-3xl shadow-none sm:p-6 transition-all duration-300 border-none bg-[#F5F7FA]">
        <CardContent className="p-0">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 5 }}
                className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0"
              >
                <IoBriefcase className="text-blue-600" size={20} />
              </motion.div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-900 text-base sm:text-lg truncate">{title}</h3>
                <p className="text-xs sm:text-sm text-gray-600">Posted: {postedDate}</p>
              </div>
            </div>
            <motion.div whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="icon" onClick={handleBookmark} className="flex-shrink-0">
                <Bookmark
                  className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${bookmarked ? "text-blue-600 fill-blue-600" : "text-gray-400"
                    }`}
                />
              </Button>
            </motion.div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">{description}</p>

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-1 text-blue-700 text-xs sm:text-sm bg-[#009FD9]/10 rounded-full px-4 py-2"
            >
              <MapPin className="w-3 h-3" />
              <span>{location}</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-1 text-blue-700 text-xs sm:text-sm bg-[#009FD9]/10 rounded-full px-4 py-2"
            >
              <Clock className="w-3 h-3" />
              <span>{type}</span>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-1 text-blue-700 text-xs sm:text-sm bg-[#009FD9]/10 rounded-full px-4 py-2"
            >
              <Calendar className="w-3 h-3" />
              <span>{duration}</span>
            </motion.div>
          </div>

          {/* Salary and Actions */}
          <div className="flex flex-col sm:flex-row items-start gap-3">
            <div className="text-xl sm:text-lg font-medium text-gray-900">
              {salary}
              <span className="text-sm sm:text-base font-normal text-gray-600">/month</span>
            </div>
            <div className="flex items-start w-full gap-2 sm:gap-3">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  variant="outline"
                  className="flex-1 sm:flex-none px-6 shadow-none bg-transparent rounded-full min-w-32 text-sm border-gray-300 text-gray-700"
                  onClick={onDetails}
                >
                  Details
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  className="flex-1 sm:flex-none shadow-none rounded-full min-w-32 px-6 bg-sky-500 hover:bg-sky-600 text-white text-sm"
                  onClick={onApply}
                >
                  Apply Now
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
