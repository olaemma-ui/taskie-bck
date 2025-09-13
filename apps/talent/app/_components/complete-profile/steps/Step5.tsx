"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import { TextInput } from "../Inputs";
import { Button } from "../../button";
import DashedDrop from "../DashedDrop";
import { HiOutlineTrash } from "react-icons/hi";
import { useEffect } from "react";
import { toast } from "react-toastify";

export default function Step5() {
  const { control, watch, formState, setValue } = useFormContext();
  const values = watch();
  const { errors } = formState;

  useEffect(() => {
    if (errors.documentUrl || errors.documentMymeType) {
      toast.error("Please upload your ID");
    }
  }, [errors]);

  const refsField = useFieldArray({ control, name: "references" });
  const certField = useFieldArray({ control, name: "certifications" });
  const eduField = useFieldArray({ control, name: "education" });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-2xl text-[#009FD9]">Vetting & Verification</h1>
        <p className="text-sm text-[#808080]">
          To maintain trust and credibility, we require a quick verification
          step.
        </p>
      </div>

      {/* ID Upload */}
      <label className="text-sm mb-2 block text-black font-semibold">
        Upload ID{" "}
        <span className="text-sm font-medium text-[#808080]">
          (Passport/National ID/Driver’s License)
        </span>
      </label>
      <DashedDrop
        file={values.documentUrl}
        onUploaded={(url, file) => {
          setValue("documentUrl", url);
          setValue("documentMimeType", file.type);
        }}
        folder="idDocument"
        accept="image/*,.pdf"
      />
      {/* References */}
      <h4 className="text-base text-black/80 font-semibold mb-2 mt-8">
        Add References
      </h4>
      <div className="bg-[#F5F7FA] rounded-3xl md:p-6 p-4">
        {refsField.fields.map((fld, idx) => (
          <div key={fld.id} className="grid md:grid-cols-7 items-end gap-6 mb-5">
            <div className="col-span-2">
              <TextInput
                name={`references.${idx}.name`}
                control={control}
                type="text"
                label="Name"
                className="bg-white!"
                placeholder="Enter name"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`references.${idx}.phoneNumber`}
                type="tel"
                control={control}
                className="bg-white!"
                label="Phone number"
                placeholder="Enter phone number"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`references.${idx}.linkedin`}
                type="url"
                control={control}
                label="LinkedIn"
                placeholder="LinkedIn URL"
              />
            </div>
            <Button
              type="button"
              className="text-white w-[40px] h-[40px] p-0! rounded-full! border border-red-600"
              onClick={() => refsField.remove(idx)}
            >
              <HiOutlineTrash size={24} className="text-red-600" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          className="text-[#009FD9]! text-sm rounded-full! px-8! border border-[#009FD9]! border-dashed"
          onClick={() =>
            refsField.append({ name: "", phoneNumber: "", linkedin: "" })
          }
        >
          + Add Another Reference
        </Button>
      </div>

      {/* Certifications */}
      <div className="mt-12 rounded-xl">
        <h4 className="text-xl font-medium text-[#009FD9] mb-4">
          Add Your Certifications
        </h4>
        {certField.fields.map((fld, idx) => (
          <div key={fld.id} className="grid md:grid-cols-7 items-end gap-6 mb-8">
            <div className="col-span-2">
              <TextInput
                name={`certifications.${idx}.title`}
                control={control}
                label="Certificate Title"
                placeholder="Certificate title"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`certifications.${idx}.certifyingBody`}
                control={control}
                label="Certifying Body"
                placeholder="Certificate body"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`certifications.${idx}.link`}
                control={control}
                type="url"
                label="Certificate Link"
                placeholder="Certificate link"
              />
            </div>
            <Button
              type="button"
              className="text-white w-[40px] h-[40px] p-0! rounded-full! border border-red-600"
              onClick={() => certField.remove(idx)}
            >
              <HiOutlineTrash size={24} className="text-red-600" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          className="text-[#009FD9]! text-sm rounded-full! px-8! border border-[#009FD9]! border-dashed"
          onClick={() => certField.append({ title: "", certifyingBody: "", link: "" })}
        >
          + Add Another Certificate
        </Button>
      </div>

      {/* Education */}
      <div className="mt-16 rounded-xl">
        <h4 className="text-lg font-xl text-[#009FD9] mb-4">Add Your Education</h4>
        {eduField.fields.map((fld, idx) => (
          <div key={fld.id} className="grid md:grid-cols-7 items-end gap-6 mb-8">
            <div className="col-span-2">
              <TextInput
                name={`education.${idx}.institution`}
                control={control}
                label="Institution"
                placeholder="Enter your institution"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`education.${idx}.degree`}
                control={control}
                label="Degree"
                placeholder="What's your degree?"
              />
            </div>
            <div className="col-span-2">
              <TextInput
                name={`education.${idx}.startYear`}
                control={control}
                type="number"
                label="Start Year"
                placeholder="What year did you start?"
              />
            </div>
            <Button
              type="button"
              className="text-white w-[40px] h-[40px] p-0! rounded-full! border border-red-600"
              onClick={() => eduField.remove(idx)}
            >
              <HiOutlineTrash size={24} className="text-red-600" />
            </Button>
          </div>
        ))}
        <Button
          type="button"
          className="text-[#009FD9]! text-sm rounded-full! px-8! border border-[#009FD9]! border-dashed"
          onClick={() => eduField.append({ institution: "", degree: "", startYear: "" })}
        >
          + Add Another Education
        </Button>
      </div>
    </div>
  );
}
