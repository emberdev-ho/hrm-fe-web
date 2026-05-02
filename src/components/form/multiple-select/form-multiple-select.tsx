"use client";

import React, { Ref } from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/components/ui/utils";

export type MultipleSelectInputProps<T extends object> = {
  label: string;
  type?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  testId?: string;
  keyValue: keyof T;
  options: T[];
  renderValue: (option: T[]) => React.ReactNode;
  renderOption: (option: T) => React.ReactNode;
};

function MultipleSelectInput<T extends object>(
  props: MultipleSelectInputProps<T> & {
    name: string;
    value: T[] | undefined | null;
    onChange: (value: T[]) => void;
    onBlur: () => void;
    ref?: Ref<HTMLButtonElement | null>;
  }
) {
  const value = props.value ?? [];
  const [open, setOpen] = React.useState(false);

  const toggle = (option: T) => {
    const isExist = value
      .map((v) => v[props.keyValue])
      .includes(option[props.keyValue]);
    const newValue = isExist
      ? value.filter((v) => v[props.keyValue] !== option[props.keyValue])
      : [...value, option];
    props.onChange(newValue);
  };

  return (
    <div className="grid gap-2">
      <Label>{props.label}</Label>
      <Popover
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) props.onBlur();
        }}
      >
        <PopoverTrigger asChild>
          <Button
            ref={props.ref}
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className={cn(
              "h-9 w-full justify-between font-normal",
              !!props.error && "border-destructive"
            )}
            disabled={props.disabled || props.readOnly}
            data-testid={props.testId}
          >
            <span className="truncate">
              {value.length > 0 ? props.renderValue(value) : props.label}
            </span>
            <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-2"
          align="start"
        >
          <div className="max-h-60 space-y-2 overflow-y-auto">
            {props.options.map((option) => {
              const kid = option[props.keyValue]?.toString() ?? "";
              const checked = value
                .map((v) => v[props.keyValue])
                .includes(option[props.keyValue]);
              const cid = `${props.testId}-${kid}`;
              return (
                <div key={kid} className="flex items-center gap-2">
                  <Checkbox
                    id={cid}
                    checked={checked}
                    onCheckedChange={() => toggle(option)}
                  />
                  <Label htmlFor={cid} className="font-normal">
                    {props.renderOption(option)}
                  </Label>
                </div>
              );
            })}
          </div>
        </PopoverContent>
      </Popover>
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

function FormMultipleSelectInput<
  TFieldValues extends FieldValues = FieldValues,
  T extends object = object,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: MultipleSelectInputProps<T> &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <MultipleSelectInput<T>
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          type={props.type}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
          testId={props.testId}
          options={props.options}
          renderOption={props.renderOption}
          renderValue={props.renderValue}
          keyValue={props.keyValue}
        />
      )}
    />
  );
}

export default FormMultipleSelectInput;
