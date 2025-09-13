"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";

import StepPills from "./StepPills";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";
import Step5 from "./steps/Step5";
import { Button } from "../button";
import {
  CompleteProfileFormDefaultValues,
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
} from "../../_schemas/completeProfileSchemas";



const schemas = [step1Schema, step2Schema, step3Schema, step4Schema, step5Schema];

export default function CompleteProfile() {
  const [step, setStep] = useState(0);

  const methods = useForm({
    resolver: zodResolver(schemas[step]!),
    mode: "onChange",
    defaultValues: CompleteProfileFormDefaultValues
  });

  const onNext = async () => {
    const valid = await methods.trigger();
    console.log({ valid });

    if (!valid) return;
    if (step < schemas.length - 1) {
      setStep(step + 1);
    } else {
      console.log("🚀 Final Submit:", methods.getValues());
      // TODO: map to DTO + call API
    }
  };

  const steps = [
    <Step1 key="1" />,
    <Step2 key="2" />,
    <Step3 key="3" />,
    <Step4 key="4" />,
    <Step5 key="5" />,
  ];

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
        noValidate
        className="h-screen flex flex-col"
      >
        {/* Step Pills / Badges */}
        <div className="flex items-center gap-4 mb-8 md:p-8 p-4">
          <StepPills
            current={step}
            //   onClick={(n) => setStep(n)}
            onClick={(n) => setStep(step < n ? step : n)}
          />
        </div>

        {/* Animated Step Content */}
        <div className="bg-white md:p-8 p-4 h-full relative overflow-auto">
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
