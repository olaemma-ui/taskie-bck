// apps/web/components/complete-profile/StepPills.tsx
"use client";

import React from "react";

export default function StepPills({ current, onClick }: { current: number; onClick?: (n: number) => void }) {
    const labels = ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"];
    return (
        <div className="flex md:gap-3 gap-2 items-center flex-wrap w-full">
            {labels.map((label, idx) => {
                const active = idx <= current;
                return (
                    <button
                        type="button"
                        key={label}
                        onClick={() => onClick?.(idx)}
                        className={`md:px-3 py-1 pb-1.5 px-2.5 rounded-full text-xs border transition md:text-[12px] text-[12px]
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
