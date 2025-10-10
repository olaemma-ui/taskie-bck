"use client";

import React, { useState } from "react";
import { HiOutlineEye, HiOutlineEyeOff } from "react-icons/hi"; // install react-icons if not yet: npm i react-icons

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, type, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";
    const inputType = isPassword && showPassword ? "text" : type;

    return (
      <div className="flex flex-col space-y-1 relative">
        {label && (
          <label className="pl- mb-1 text-sm text-black/80 font-semibold">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={inputType}
          {...props}
          className={`text-black/80 text-sm rounded-full bg-[#F5F7FA] min-h-[45px] px-4 pr-10 py-2 focus:outline-none outline-none focus:ring-2 ${error
              ? "border-red-500 focus:ring-red-300"
              : "border-gray-300 focus:ring-blue-300"
            } ${props.className || ""}`}
        />
        {/* Toggle button */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[36px] text-gray-500"
          >
            {showPassword ? (
              <HiOutlineEyeOff size={20} />
            ) : (
              <HiOutlineEye size={20} />
            )}
          </button>
        )}
        {error && <span className="pl-4 text-xs text-red-500">{error}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
