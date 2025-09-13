// apps/web/components/complete-profile/Inputs.tsx
"use client";

import React from "react";
import { Controller, Control } from "react-hook-form";
import { Input } from "../Input";

export function TextInput({
    name,
    label,
    className,
    control,
    placeholder,
    type = "text",
}: {
    name: string;
    control: Control;
    className? : string,
    label?: string;
    placeholder?: string;
    type?: React.HTMLInputTypeAttribute;
}) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <>
            <Input
              {...field}
              type={type}
              className={className}
              label={label}
              placeholder={placeholder}
              error={fieldState.error?.message}
            />
          </>
        )}
      />
    );
}
