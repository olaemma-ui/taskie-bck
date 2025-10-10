"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";
import { Button } from "../../../../../packages/ui/src/button";
import {
  DEFAULT_CLIENT_PROFILE,
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
} from "../../_schemas/completeClientProfileSchemas";
import { useRouter } from "next/navigation";
import { mapToCompleteTalentProfileDto } from "../../../../../packages/core/domain/entities/complete-talent-profile";
import { toast } from "react-toastify";
import { useCompleteClientProfile } from "../../_hooks/useCompleteAccount";
import { IoArrowBack } from "react-icons/io5";
import StepPills from '../../../../../packages/ui/src/StepPills';



const schemas = [step1Schema, step2Schema, step3Schema, step4Schema];

export default function CompleteProfile() {
  const router = useRouter();

  const [step, setStep] = useState(0);

  const { mutate: completeProfile, error, isPending } = useCompleteClientProfile();

  const methods = useForm({
    resolver: zodResolver(schemas[step]!),
    mode: "onChange",
    defaultValues: DEFAULT_CLIENT_PROFILE
  });

  const handleSubmit = (form: any) => {

    completeProfile(form, {
      onSuccess: (data) => {
        if (data.success) {
          router.push("/dashboard");
        } else {
          toast.error(data.error?.message);
        }
      },
      onError: (error) => {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An error occurred");
        }
      },
    });
    // setErrors({});
  };



  const onNext = async () => {
    const valid = await methods.trigger();

    console.log({valid})
    console.log("🚀 Final Submit:", methods.getValues());

    if (!valid) return;
    if (step < schemas.length - 1) {
      setStep(step + 1);
    } else {
      let request = mapToCompleteTalentProfileDto(methods.getValues());
      console.log({ request });
      handleSubmit(request);
    }
  };

  const steps = [
    <Step1 key="1" />,
    <Step2 key="2" />,
    <Step3 key="3" />,
    <Step4 key="4" />,
  ];

  return (
    <FormProvider {...methods}>
      <div className="bg-white pb-2 fixed z-10 w-full max-w-6xl">

        <div className="flex flex-wrap md:gap-8 gap-4 justify-between md:px-8 pt-5 px-4">
          <Button
            onClick={() => setStep(Math.max(0, step - 1))}
            className="border border-gray-200 rounded-full! md:h-10 md:w-10 w-8 h-8 outline-none cursor-pointer p-0! shadow-none">
            <IoArrowBack className="text-black/70 md:text-base text-xs" />
          </Button>

          {/* Step Pills / Badges */}
          <div className="flex items-center gap-4">
            <StepPills
              current={step}
                // onClick={(n) => setStep(n)}
              onClick={(n) => isPending ? {} : setStep(step < n ? step : n)}
            />
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
        noValidate
        className="h-screen- pt-28 md:pt-24  flex justify-center flex-col"
      >

        {/* Animated Step Content */}
        <div className="md:px-8 px-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ x: 120, opacity: 0, scale: 0.98 }}
              animate={{ x: 0, opacity: 1, scale: 1 }}
              exit={{ x: -120, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="pb-8"
            >
              {steps[step]}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="md:mt-16 mb-8 items-center md:grid grid-cols-3 justify-between">
            <Button
              type="submit"
              loading={isPending}
              disabled={isPending}
              className="px-6 py-2 rounded-full! w-full! bg-[#009FD9] text-white"
            >
              {step === steps.length - 1 ? "Submit" : "Next"}
            </Button>
          </div>
        </div>
      </form>
    </FormProvider>
  );
}
