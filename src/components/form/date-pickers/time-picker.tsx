"use client";

import * as React from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Ref } from "react";
import { cn } from "@/components/ui/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  formatTimeForInput,
  mergeDateAndTimeString,
} from "@/components/form/date-pickers/datetime-utils";

type ValueDateType = Date | null | undefined;

export type TimePickerFieldProps = {
  disabled?: boolean;
  className?: string;
  autoFocus?: boolean;
  readOnly?: boolean;
  label: string;
  testId?: string;
  error?: string;
  defaultValue?: ValueDateType;
};

function TimePickerInput(
  props: TimePickerFieldProps & {
    name: string;
    value: ValueDateType;
    onChange: (value: ValueDateType) => void;
    onBlur: () => void;
    ref?: Ref<HTMLInputElement | null>;
  }
) {
  const base = props.value ?? new Date();

  return (
    <div
      className={cn("grid gap-2", props.className)}
      data-testid={props.testId}
    >
      <Label
        htmlFor={`time-${props.name}`}
        data-testid={`${props.testId}-label`}
      >
        {props.label}
      </Label>
      <Input
        ref={props.ref}
        id={`time-${props.name}`}
        type="time"
        step={1}
        value={formatTimeForInput(props.value)}
        onChange={(e) => {
          const v = e.target.value;
          if (!v) {
            props.onChange(null);
            return;
          }
          props.onChange(mergeDateAndTimeString(base, v));
        }}
        onBlur={props.onBlur}
        disabled={props.disabled}
        readOnly={props.readOnly}
        autoFocus={props.autoFocus}
        data-testid={props.testId}
      />
      {!!props.error && (
        <p
          className="text-destructive text-sm"
          data-testid={`${props.testId}-error`}
        >
          {props.error}
        </p>
      )}
    </div>
  );
}

function FormTimePickerInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: TimePickerFieldProps &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <TimePickerInput
          {...field}
          defaultValue={props.defaultValue}
          autoFocus={props.autoFocus}
          label={props.label}
          disabled={props.disabled}
          readOnly={props.readOnly}
          testId={props.testId}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

export default FormTimePickerInput;
