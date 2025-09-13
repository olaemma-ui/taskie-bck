// apps/web/components/ui/Spinner.tsx
"use client";

import React from "react";

export default function Spinner({ size = 18, color = "#fff" }: { size?: number; color?: string }) {
  return (
    <div
      className="animate-spin rounded-full border-2 border-transparent"
      style={{
        width: size,
        height: size,
        borderTopColor: color,
        borderRightColor: "rgba(255,255,255,0.25)",
        borderBottomColor: "rgba(255,255,255,0.25)",
      }}
    />
  );
}
