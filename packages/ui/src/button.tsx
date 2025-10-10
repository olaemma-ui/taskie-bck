"use client";

import React from "react";
import Spinner from "../components/ui/spinner";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

export const Button: React.FC<ButtonProps> = ({ loading, children, ...props }) => (
  <button
    {...props}
    disabled={loading || props.disabled}
    className={`px-4 py-2 rounded-lg cursor-pointer hover:opacity-80 transition-all duration-300 font-medium shadow ${loading ? "opaccity-40" : "text-white"
      } disabled:opacity-50 items-center justify-center flex gap-2 ${props.className}`}
  >
    {loading ? <Spinner size={24} /> : children}
  </button>
);
