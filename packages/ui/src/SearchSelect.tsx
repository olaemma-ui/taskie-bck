"use client";

import { useState, useMemo } from "react";
import { useController, Control } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";

type Option = {
    label: string;
    value: string;
};

interface SearchSelectProps {
    name: string;
    control: Control;
    options: Option[];
    placeholder?: string;
    label?: string;
}

export default function SearchSelect({
    name,
    control,
    options,
    placeholder = "Search...",
    label,
}: SearchSelectProps) {
    const { field, fieldState } = useController({ name, control });
    const [query, setQuery] = useState("");
    const [open, setOpen] = useState(false);

    const filtered = useMemo(() => {
        return options.filter((opt) =>
            opt.label.toLowerCase().includes(query.toLowerCase())
        );
    }, [query, options]);

    return (
        <div className="w-full relative">
            {label && (
                <label className="text-sm font-semibold text-black/80 mb-1 block">{label}</label>
            )}

            <button
                type="button"
                className={`w-full px-4 py-3 cursor-pointer focus:border-[#009FD9] bg-[#F5F7FA] rounded-full text-sm text-left ${field.value ? "text-gray-900" : "text-gray-400"
                    }`}
                onClick={() => setOpen((o) => !o)}
            >
                {field.value
                    ? options.find((opt) => opt.value === field.value)?.label
                    : placeholder}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-20 mt-1 w-full bg-white border- rounded-lg shadow-lg max-h-64 overflow-y-auto"
                    >
                        <div className="p-2">
                            <input
                                type="text"
                                className="w-full px-2 py-1 text-sm rounded-xl border- bg-gray-50"
                                placeholder="Type to search..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                            />
                        </div>

                        <div>
                            {filtered.length > 0 ? (
                                filtered.map((opt) => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => {
                                            field.onChange(opt.value);
                                            setOpen(false);
                                            setQuery("");
                                        }}
                                        className={`block w-full text-sm text-left px-3 py-1.5 hover:bg-sky-50 ${field.value === opt.value
                                                ? "bg-sky-100 text-sky-600"
                                                : "text-gray-700"
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))
                            ) : (
                                <div className="px-4 py-2 text-gray-400">No results found</div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {fieldState.error && (
                <p className="mt-1 pl-4 text-[12px] text-red-500">
                    {fieldState.error.message}
                </p>
            )}
        </div>
    );
}
