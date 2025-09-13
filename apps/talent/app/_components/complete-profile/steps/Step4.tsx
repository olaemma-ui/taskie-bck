"use client";

import { useFormContext } from "react-hook-form";
import DashedDrop from "../DashedDrop";
import { toast } from "react-toastify";
import { useEffect } from "react";

export default function Step4() {
  const { watch, setValue, formState } = useFormContext();
  const values = watch();
  const { errors } = formState;

  useEffect(() => {
    if (errors.resume) {
      toast.error('Please upload your resume');
    }

  }, [errors]);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl text-[#009FD9]">Show your experience</h1>
        <p className="text-sm text-[#808080]">
          Upload your resume and case studies, and add a short bio to stand out.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-3">
        {/* Resume */}
        <div>
          <label className="text-sm text-black/80 font-semibold mb-2 block">
            Upload Resume{" "}
            <span className="text-sm font-medium text-[#808080]">
              (note: “Remove personal details before uploading”)
            </span>
          </label>
          <DashedDrop
            file={values.resume?.originalName}
            onUploaded={(url, file) =>
              setValue("resume", { fileUrl: url, originalName: file.name })
            }
            accept=".pdf,.doc,.docx"
            folder="resume"
          />
        </div>

        {/* Case Studies */}
        <div>
          <label className="text-sm font-semibold text-black/80 mb-2 block">
            Upload Case Studies{" "}
            <span className="text-sm font-medium text-[#808080]">
              (optional)
            </span>
          </label>
          <DashedDrop
            file={values.caseStudies?.title}
            onUploaded={(url, file) =>
              setValue("caseStudies", { fileUrl: url, title: file.name })
            }
            accept=".pdf,.doc,.docx"
            folder="case-study"
          />
        </div>

        {/* Bio */}
        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-black/80 mb-2 block">
            Bio{" "}
            <span className="text-[#808080] font-medium text-xs">
              (150 words max)
            </span>
          </label>
          <textarea
            value={values.bio || ""}
            onChange={(e) => setValue("bio", e.target.value)}
            className="w-full min-h-[180px] font-medium text-[#494949] rounded-3xl p-4 
                       focus:border placeholder:text-xs text-xs transition-all 
                       duration-300 focus:shadow-[#009FD9]/10 focus:border-[#009FD9] 
                       bg-[#F5F7FA] outline-none"
            placeholder="Add bio (150 words max → Example: “Experienced Backend Engineer passionate about scalable APIs...”)"
          />
          {errors.bio?.message && (
            <p className="text-sm w-full text-red-600 mt-2">{String(errors.bio.message)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
