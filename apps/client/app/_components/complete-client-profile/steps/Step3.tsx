"use client";

import { useFormContext } from "react-hook-form";
import SearchSelect from "../../../../../../packages/ui/src/SearchSelect";

export default function Step3() {
  const { control } = useFormContext();

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl text-[#009FD9]">
          Work Preferences
          </h1>
        <p className="text-sm text-[#808080]">
          Choose how, when, and where you’d like to work.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <SearchSelect
            name="engagementType"
            label="Engagement Type"
            control={control}
            options={[
              { label: "Select", value: "" },
              { label: "Full-time", value: "full_time" },
              { label: "Part-time", value: "part_time" },
              { label: "Contract", value: "contract" },
            ]}
          />
        </div>

        <div>
          <SearchSelect
            name="availability"
            control={control}
            label="Availability"
            options={[
              { label: "Select", value: "" },
              { label: "Immediately", value: "immediate" },
              { label: "2 weeks", value: "2_weeks" },
            ]}
          />
        </div>

        <div>
          <SearchSelect
            name="workHours"
            control={control}
            label="Work Hours"
            options={[
              { label: "Select", value: "" },
              { label: "9am - 5pm", value: "9-5" },
              { label: "Flexible", value: "flex" },
            ]}
          />
        </div>

        <div className="md:col-span-3">
          <SearchSelect
            name="workplace"
            control={control}
            label="Workplace"
            options={[
              { label: "Remote", value: "remote" },
              { label: "Onsite", value: "onsite" },
              { label: "Hybrid", value: "hybrid" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
