"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Ref } from "react";
import useLanguage from "@/services/i18n/use-language";
import { getValueByKey } from "@/components/form/date-pickers/helper";
import { cn } from "@/components/ui/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";

type ValueDateType = Date | null | undefined;

export type DatePickerFieldProps = {
  disabled?: boolean;
  className?: string;
  minDate?: Date;
  maxDate?: Date;
  autoFocus?: boolean;
  readOnly?: boolean;
  label: string;
  testId?: string;
  error?: string;
  defaultValue?: ValueDateType;
};

function DatePickerInput(
  props: DatePickerFieldProps & {
    name: string;
    value: ValueDateType;
    onChange: (value: ValueDateType) => void;
    onBlur: () => void;
    ref?: Ref<HTMLButtonElement | null>;
  }
) {
  const language = useLanguage();
  const locale = getValueByKey(language);
  const [open, setOpen] = React.useState(false);

  return (
    <div
      className={cn("grid gap-2", props.className)}
      data-testid={props.testId}
    >
      <Label data-testid={`${props.testId}-label`}>{props.label}</Label>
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
            id={`date-${props.name}`}
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal",
              !props.value && "text-muted-foreground"
            )}
            disabled={props.disabled || props.readOnly}
            autoFocus={props.autoFocus}
            data-testid={props.testId}
          >
            <CalendarIcon className="mr-2 size-4" />
            {props.value ? format(props.value, "PPP", { locale }) : props.label}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            locale={locale}
            selected={props.value ?? undefined}
            onSelect={(d) => {
              props.onChange(d ?? null);
              setOpen(false);
            }}
            disabled={(date) => {
              if (props.minDate && date < props.minDate) return true;
              if (props.maxDate && date > props.maxDate) return true;
              return false;
            }}
            initialFocus
          />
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

function FormDatePickerInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: DatePickerFieldProps &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <DatePickerInput
          {...field}
          defaultValue={props.defaultValue}
          autoFocus={props.autoFocus}
          label={props.label}
          disabled={props.disabled}
          readOnly={props.readOnly}
          testId={props.testId}
          minDate={props.minDate}
          maxDate={props.maxDate}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}

export default FormDatePickerInput;
