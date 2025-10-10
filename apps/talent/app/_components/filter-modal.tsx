"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Search } from "lucide-react"
import { useState } from "react"
import { Button } from "./ui/button"
import { Checkbox } from "../../../../packages/ui/components/ui/checkbox"
import { Input } from "./ui/input"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select"

interface FilterModalProps {
  isOpen: boolean
  onClose: () => void
}

export function FilterModal({ isOpen, onClose }: FilterModalProps) {
  const [filters, setFilters] = useState({
    engagementType: {
      oneTime: true,
      placement: false,
      retainer: false,
    },
    locationPreference: {
      remote: false,
      hybrid: true,
      onSite: false,
    },
    timeZone: {
      northAmerica: false,
      emea: false,
      flexible: true,
    },
    experienceLevel: {
      junior: true,
      midLevel: false,
      senior: false,
    },
  })

  const handleFilterChange = (category: keyof typeof filters, key: string, value: boolean) => {
    setFilters((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }))
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl z-50 max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">Filter</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="p-6 space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by title, company or job keyword..."
                  className="pl-10 bg-gray-50 border-gray-200"
                />
              </div>

              {/* Engagement Type */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Engagement Type</h3>
                <div className="space-y-2">
                  {Object.entries({
                    oneTime: "One-time project",
                    placement: "Placement",
                    retainer: "Retainer",
                  }).map(([key, label]) => (
                    <motion.div key={key} whileHover={{ x: 2 }} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={filters.engagementType[key as keyof typeof filters.engagementType]}
                        onCheckedChange={(checked) => handleFilterChange("engagementType", key, checked as boolean)}
                      />
                      <label htmlFor={key} className="text-sm text-gray-700 cursor-pointer">
                        {label}
                      </label>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Location Preference */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Location Preference</h3>
                <div className="space-y-2">
                  {Object.entries({
                    remote: "Remote",
                    hybrid: "Hybrid",
                    onSite: "On-site",
                  }).map(([key, label]) => (
                    <motion.div key={key} whileHover={{ x: 2 }} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={filters.locationPreference[key as keyof typeof filters.locationPreference]}
                        onCheckedChange={(checked) => handleFilterChange("locationPreference", key, checked as boolean)}
                      />
                      <label htmlFor={key} className="text-sm text-gray-700 cursor-pointer">
                        {label}
                      </label>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Time Zone Preference */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Time Zone Preference</h3>
                <div className="space-y-2">
                  {Object.entries({
                    northAmerica: "North America hour",
                    emea: "EMEA hours",
                    flexible: "Flexible",
                  }).map(([key, label]) => (
                    <motion.div key={key} whileHover={{ x: 2 }} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={filters.timeZone[key as keyof typeof filters.timeZone]}
                        onCheckedChange={(checked) => handleFilterChange("timeZone", key, checked as boolean)}
                      />
                      <label htmlFor={key} className="text-sm text-gray-700 cursor-pointer">
                        {label}
                      </label>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Experience Level</h3>
                <div className="space-y-2">
                  {Object.entries({
                    junior: "Junior",
                    midLevel: "Mid-level",
                    senior: "Senior",
                  }).map(([key, label]) => (
                    <motion.div key={key} whileHover={{ x: 2 }} className="flex items-center space-x-2">
                      <Checkbox
                        id={key}
                        checked={filters.experienceLevel[key as keyof typeof filters.experienceLevel]}
                        onCheckedChange={(checked) => handleFilterChange("experienceLevel", key, checked as boolean)}
                      />
                      <label htmlFor={key} className="text-sm text-gray-700 cursor-pointer">
                        {label}
                      </label>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Sort</h3>
                <Select defaultValue="newest">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                    <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button className="w-full bg-sky-500 hover:bg-sky-600 text-white py-3 rounded-xl" onClick={onClose}>
                  Apply
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
