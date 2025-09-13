// apps/web/components/complete-profile/StepPills.tsx
"use client";

import React from "react";

export default function StepPills({ current, onClick }: { current: number; onClick?: (n: number) => void }) {
    const labels = ["STEP 1", "STEP 2", "STEP 3", "STEP 4", "STEP 5"];
    return (
        <div className="flex md:gap-3 gap-2 items-center flex-wrap w-full">
            {labels.map((label, idx) => {
                const active = idx <= current;
                return (
                    <button
                        type="button"
                        key={label}
                        onClick={() => onClick?.(idx)}
                        className={`px-5 py-2 rounded-full text-xs border transition
                            ${active
                                ? "bg-[#009FD9]/16 cursor-pointer border-[#009FD9] text-[#009FD9]"
                                : "bg-transparent border-dashed border-gray-300 text-gray-400"
                            }`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
}
