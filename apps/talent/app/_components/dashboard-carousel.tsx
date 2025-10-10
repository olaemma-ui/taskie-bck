"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../../../../packages/ui/components/ui/carousel"

import { ProfileVettingStatusCard } from "./profile-vetting-status-card"
import { JobApplicationsOpportunitiesCard } from "./job-applications-opportunities-card"
import { AdminFeedbackCard } from "./admin-feedback-card"
import { PerformanceInsightCard } from "./performance-insight-card"
import { LearningResourcesCard } from "./learning-resources-card"

const cards = [
  { id: "profile", component: ProfileVettingStatusCard },
  { id: "applications", component: JobApplicationsOpportunitiesCard },
  { id: "feedback", component: AdminFeedbackCard },
  { id: "performance", component: PerformanceInsightCard },
  { id: "learning", component: LearningResourcesCard },
]

export function DashboardCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0)

  return (
    <div className="w-full relative">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        setApi={(api) => {
          if (!api) return
          api.on("select", () => {
            setCurrentIndex(api.selectedScrollSnap())
          })
        }}
        className="w-full"
      >
        <CarouselContent>
          {cards.map(({ id, component: Component }) => (
            <CarouselItem
              key={id}
              className="basis-full md:basis-1/2! p-4"
            >
              <Component />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Arrows */}
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 flex bg-gray-100 text-gray-300 border-gray-300" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 flex bg-gray-100 text-gray-300 border-gray-300" />
      </Carousel>

      {/* Page Indicators */}
      <div className="flex justify-center mt-4 space-x-2">
        {cards.map((_, index) => (
          <div
            key={index}
            className={`w-8 h-2 rounded-full transition-all ${
              index === currentIndex
                ? "bg-blue-500 scale-x-110!"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
