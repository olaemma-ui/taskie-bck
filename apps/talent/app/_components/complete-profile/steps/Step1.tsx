"use client";

import SearchSelect from "../../SearchSelect";
import { TextInput } from "../Inputs";
import { useFormContext } from "react-hook-form";

export default function Step1() {
    const { control } = useFormContext();

    return (
        <div className="space-y-12">
            <div className="space-y-2">
                <h1 className="text-2xl text-[#009FD9]">Tell us about yourself</h1>
                <p className="text-sm text-[#808080]">
                    This helps businesses understand who you are and what you bring to
                    the table.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <SearchSelect
                        name="country"
                        control={control}
                        label="Country"
                        options={[
                            { label: "Select Country", value: "" },
                            { label: "Nigeria", value: "NG" },
                            { label: "United States", value: "US" },
                        ]}
                    />
                </div>

                <TextInput
                    label="City"
                    name="city"
                    control={control}
                    placeholder="Enter city"
                />

                <TextInput
                    name="timeZone"
                    label="Time Zone"
                    control={control}
                    placeholder={Intl.DateTimeFormat().resolvedOptions().timeZone}
                />

                <TextInput
                    label="LinkedIn"
                    name="linkedIn"
                    control={control}
                    placeholder="https://linkedin.com/in/..."
                />

                <TextInput
                    name="yearsOfExperience"
                    label="Years of Experience"
                    type="number"
                    control={control}
                    placeholder="Enter years of experience"
                />
                <SearchSelect
                    name="primaryRole"
                    control={control}
                    label="Primary Role"
                    options={[
                        { label: "Select", value: "" },
                        { label: "Frontend Developer", value: "frontend" },
                        { label: "Backend Developer", value: "backend" },
                        { label: "UI/UX Designer", value: "uiux" },
                    ]}
                />
            </div>
        </div >
    );
}
