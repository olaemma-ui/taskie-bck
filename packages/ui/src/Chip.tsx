// apps/web/components/complete-profile/Chip.tsx
"use client";

import React from "react";
import { CgClose } from "react-icons/cg";

export default function Chip({ label, onRemove }: { label: string; onRemove?: () => void }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#009FD9] mr-2 mt-2">
      <span className="text-sm text-[#009FD9]">{label}</span>
      {onRemove && (
        <button
          onClick={onRemove}
          className="text-xs cursor-pointer transition-all duration-300 ease-out text-[#009FD9] hover:text-red-500"
        >
          <CgClose className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
