"use client";

import SearchSelect from "../../../../../../packages/ui/src/SearchSelect";
import { useFormContext } from "react-hook-form";
import { TextInput } from '../../../../../../packages/ui/src/Inputs-with-controller';

export default function Step1() {
    const { control } = useFormContext();

    return (
        <div className="space-y-12">
            <div className="space-y-2">
                <h1 className="text-2xl text-[#009FD9]">
                    Tell us about your company
                </h1>
                <p className="text-sm text-[#808080]">
                    This helps us understand your business context and match you with the right talent.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <TextInput
                    label="Company Name"
                    name="companyName"
                    control={control}
                    placeholder="Enter company name"
                />

                <div>
                    <SearchSelect
                        name="industry"
                        control={control}
                        label="Industry"
                        options={[
                            { label: "Artificial Intelligence", value: "AI" },
                            { label: "Software Development", value: "SD" },
                            { label: "Machine Learning", value: "ML" },
                            { label: "Retail", value: "RET" },
                            { label: "Banking", value: "BK" },
                            { label: "Manufacturing", value: "MAN" },
                            { label: "Healthcare", value: "HC" },
                            { label: "Education", value: "ED" },
                            { label: "Entertainment", value: "ENT" },
                            { label: "Finance", value: "FIN" },
                            { label: "Non-Profit", value: "NP" },
                            { label: "Other", value: "other" },
                        ]}
                    />
                </div>
                <div>
                    <SearchSelect
                        name="companySize"
                        control={control}
                        label="Company Size"
                        options={[
                            { label: "0 - 5", value: "0-5" },
                            { label: "6 - 10", value: "6-10" },
                            { label: "11 - 15", value: "11-15" },
                            { label: "16 - 20", value: "16-20" },
                            { label: "50 - 100", value: "50-100" },
                            { label: "100+", value: "100+" },
                        ]}
                    />
                </div>
                <div>
                    <SearchSelect
                        name="country"
                        control={control}
                        label="Country"
                        options={[
                            { label: "United States", value: "US" },
                            { label: "Canada", value: "CA" },
                            { label: "United Kingdom", value: "UK" },
                            { label: "India", value: "IN" },
                            { label: "China", value: "CN" },
                            { label: "Germany", value: "DE" },
                            { label: "France", value: "FR" },
                            { label: "Japan", value: "JP" },
                            { label: "Brazil", value: "BR" },
                            { label: "Australia", value: "AU" },
                        ]}
                    />
                </div>
            </div>
        </div >
    );
}
