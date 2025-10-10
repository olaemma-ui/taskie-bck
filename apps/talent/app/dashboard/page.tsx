"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Sidebar } from "../../../../packages/ui/components/sidebar"
import { Header } from "../_components/header"
import { MobileSidebar } from "../../../../packages/ui/src/mobile-sidebar"
import { ActivityTimeline } from "../_components/activity-timeline"
import { DashboardCarousel } from "../_components/dashboard-carousel"
import { ProfileCard } from "../_components/profile-card"
import { VettingBadgeCard } from "../_components/vetting-badge-card"
import { HandShake } from "@solar-icons/react"

export default function Dashboard() {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

    return (
        <div className="min-h-screen bg-white">
            {/* Desktop Sidebar */}
            <Sidebar className="hidden lg:block!" />

            {/* Mobile Sidebar */}
            <MobileSidebar isOpen={isMobileSidebarOpen} onClose={() => setIsMobileSidebarOpen(false)} />

            {/* Main Content */}
            <div className="flex-1 flex flex-col lg:ml-64">
                {/* Header */}
                <Header
                    showWelcomeMessage={true}
                    onMenuClick={() => setIsMobileSidebarOpen(true)}
                    title="Dashboard" />

                {/* Main Content Area */}
                <main className="flex-1 p-4 sm:p-6 space-y-6 sm:space-y-8">

                    {/* Top Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-9! gap-6">
                        <div className="md:col-span-4">
                            <ProfileCard />
                        </div>
                        <div className="md:col-span-5">
                            <VettingBadgeCard />
                        </div>
                    </div>

                    <DashboardCarousel />

                    {/* Activity Timeline */}
                    <ActivityTimeline />
                </main>
            </div>
        </div>
    )
}
