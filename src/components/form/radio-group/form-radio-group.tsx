"use client";

import { Ref, ReactNode } from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export type RadioInputProps<T> = {
  label: string;
  type?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  testId?: string;
  keyValue: keyof T;
  options: T[];
  keyExtractor: (option: T) => string;
  renderOption: (option: T) => ReactNode;
};

function RadioInput<T>(
  props: RadioInputProps<T> & {
    name: string;
    value: T | undefined | null;
    onChange: (value: T) => void;
    onBlur: () => void;
    ref?: Ref<HTMLDivElement | null>;
  }
) {
  const v = props.value?.[props.keyValue]?.toString() ?? "";

  return (
    <fieldset ref={props.ref} className="grid gap-3" data-testid={props.testId}>
      <legend
        className="text-sm font-medium"
        data-testid={`${props.testId}-label`}
      >
        {props.label}
      </legend>
      <RadioGroup
        value={v}
        onValueChange={(next) => {
          const opt = props.options.find(
            (o) => o[props.keyValue]?.toString() === next
          );
          if (opt) props.onChange(opt);
        }}
        disabled={props.disabled || props.readOnly}
        className="gap-3"
      >
        {props.options.map((option) => {
          const kid = props.keyExtractor(option);
          const oid = `${props.testId}-${kid}`;
          return (
            <div key={kid} className="flex items-center gap-2">
              <RadioGroupItem
                value={option[props.keyValue]?.toString() ?? ""}
                id={oid}
                data-testid={oid}
              />
              <Label htmlFor={oid} className="font-normal">
                {props.renderOption(option)}
              </Label>
            </div>
          );
        })}
      </RadioGroup>
      {!!props.error && (
        <p
          className="text-destructive text-sm"
          data-testid={`${props.testId}-error`}
        >
          {props.error}
        </p>
      )}
    </fieldset>
  );
}

function FormRadioInput<
  TFieldValues extends FieldValues = FieldValues,
  T = unknown,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: RadioInputProps<T> &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <RadioInput<T>
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          type={props.type}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
          testId={props.testId}
          options={props.options}
          keyValue={props.keyValue}
          keyExtractor={props.keyExtractor}
          renderOption={props.renderOption}
        />
      )}
    />
  );
}

export default FormRadioInput;
