"use client";

import { useFormContext } from "react-hook-form";

import { Input } from "../../../../../../packages/ui/src/Input";
import Chip from '../../../../../../packages/ui/src/Chip';
import SearchSelect from "../../../../../../packages/ui/src/SearchSelect";
import { useEffect } from "react";
import { hiringNeeds } from '../../../../../../packages/core/domain/data/hiring-needs';

export default function Step2() {
    const { watch, setValue, control } = useFormContext();
    const values = watch();


    const addSkill = (skill: string) => {
        if (!skill) return;
        const next = Array.from(new Set([...(values.skills || []), skill]));
        setValue("skills", next, { shouldValidate: true });
    };

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <h1 className="text-2xl text-[#009FD9]">Showcase your expertise</h1>
                <p className="text-sm text-[#808080]">
                    Select your core skills and tools to get matched with the right opportunities.
                </p>
            </div>

            <SearchSelect
                name="hiringNeeds"
                control={control}
                label="Industry"
                options={
                    hiringNeeds.map((h) => ({
                        label: h.title,
                        value: h.id,
                    }))
                }
            />
            <div className="grid md:grid-cols-3 gap-3 items-center w-full">

                <Input
                    id="skill-input"
                    label="Skills"
                    type="text"
                    className="flex-1 px-4 py- text-sm rounded-full"
                    placeholder="Search skills and press Enter"
                    onKeyDown={(e) => {
                        const v = (e.target as HTMLInputElement).value.trim();
                        if (e.key === "Enter" && v) {
                            e.preventDefault();
                            addSkill(v);
                            (e.target as HTMLInputElement).value = "";
                        }
                    }}
                />
            </div>

            <div className="mt-1 flex flex-wrap">
                {(values.skills || []).map((s: string, i: number) => (
                    <Chip
                        key={s + i}
                        label={s}
                        onRemove={() => setValue("skills", (values.skills || []).filter((x: string) => x !== s))}
                    />
                ))}
            </div>

            {/* <div className="mt-6">
                <div className="text-sm font-medium mb-2">Suggested</div>
                <div className="flex flex-wrap gap-2">
                    {suggestedSkills.map((s) => (
                        <button
                            type="button"
                            className="px-3 py-1 rounded-full border border-sky-200 text-sky-600 bg-white"
                            key={s}
                            onClick={() => addSkill(s)}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div> */}
        </div>
    );
}
