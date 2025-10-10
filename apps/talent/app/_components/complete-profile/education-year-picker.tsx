import { useEffect } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { TextInput } from "../../../../../packages/ui/src/Inputs-with-controller";


type EducationFieldProps = {
  idx: number;
};

export function EducationField({ idx }: EducationFieldProps) {
  const { control, watch, setError, clearErrors } = useFormContext();

  const startYear = watch(`education.${idx}.startYear`);
  const endYear = watch(`education.${idx}.endYear`);
  const stillSchooling = watch(`education.${idx}.stillSchooling`);

  useEffect(() => {
    if (!stillSchooling && startYear && endYear) {
      if (parseInt(endYear) <= parseInt(startYear)) {
        setError(`education.${idx}.endYear`, {
          type: "manual",
          message: "End year must be greater than start year",
        });
      } else {
        clearErrors(`education.${idx}.endYear`);
      }
    }
  }, [startYear, endYear, stillSchooling, idx, setError, clearErrors]);

  return (
    <div className="grid md:grid-cols-12 md:gap-0 gap-4 items-end">
      {/* Checkbox */}
      <div className="col-span-2 flex md:flex-col md:pb-4.5 w-full items-center md:gap-3">

        <label
          htmlFor={`${name}-stillSchooling`}
          className="text-[14px] w-full text-black/80 font-semibold"
        >
          <span className="md:hidden">Are you still in school ?</span>
          <span className="md:block hidden">Schooling</span>
        </label>
        <Controller
          name={`education.${idx}.stillSchooling`}
          control={control}
          render={({ field }) => (
            <input
              type="checkbox"
              {...field}
              checked={field.value || false}
              className="w-5 h-5 md:mr-4"
            />
          )}
        />

      </div>
      {/* Start Year: expands when end year hidden */}
      <div className={`pl-4 ${stillSchooling ? "col-span-10" : "col-span-5"} w-full`}>
        <TextInput
          name={`education.${idx}.startYear`}
          control={control}
          type="date"
          className={`${stillSchooling ? '' : 'md:rounded-r-[100px]'}`}
          label="Start Year"
          placeholder="What year did you start"
        />
      </div>

      {/* End Year: shown only when NOT still schooling */}
      {!stillSchooling && (
        <div className="pr-4 col-span-5 w-full">
          <TextInput
            name={`education.${idx}.endYear`}
            control={control}
            className="md:rounded-l-[100px]"
            type="date"
            label="End Year"
            placeholder="00-00"
          />
        </div>
      )}


    </div>
  );
}