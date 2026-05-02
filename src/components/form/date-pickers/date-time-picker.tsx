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
import {
  formatTimeForInput,
  mergeDateAndTimeString,
} from "@/components/form/date-pickers/datetime-utils";
import { cn } from "@/components/ui/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

type ValueDateType = Date | null | undefined;

export type DateTimePickerFieldProps = {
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

function DateTimePickerInput(
  props: DateTimePickerFieldProps & {
    name: string;
    value: ValueDateType;
    onChange: (value: ValueDateType) => void;
    onBlur: () => void;
    ref?: Ref<HTMLDivElement | null>;
  }
) {
  const language = useLanguage();
  const locale = getValueByKey(language);
  const [open, setOpen] = React.useState(false);
  const datePart = props.value ?? new Date();

  return (
    <div
      ref={props.ref}
      className={cn("grid gap-2", props.className)}
      data-testid={props.testId}
    >
      <Label data-testid={`${props.testId}-label`}>{props.label}</Label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
        <Popover
          open={open}
          onOpenChange={(next) => {
            setOpen(next);
            if (!next) props.onBlur();
          }}
        >
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal sm:w-[220px]",
                !props.value && "text-muted-foreground"
              )}
              disabled={props.disabled || props.readOnly}
              autoFocus={props.autoFocus}
              type="button"
            >
              <CalendarIcon className="mr-2 size-4" />
              {props.value
                ? format(props.value, "PPP", { locale })
                : "Pick date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              locale={locale}
              selected={props.value ?? undefined}
              onSelect={(d) => {
                if (!d) {
                  props.onChange(null);
                  return;
                }
                const withTime = props.value
                  ? mergeDateAndTimeString(d, formatTimeForInput(props.value))
                  : d;
                props.onChange(withTime);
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
        <Input
          type="time"
          step={1}
          className="sm:w-[140px]"
          value={formatTimeForInput(props.value)}
          disabled={props.disabled}
          readOnly={props.readOnly}
          onChange={(e) => {
            const v = e.target.value;
            if (!v) {
              props.onChange(null);
              return;
            }
            props.onChange(mergeDateAndTimeString(datePart, v));
          }}
          onBlur={props.onBlur}
        />
      </div>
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

function FormDateTimePickerInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: DateTimePickerFieldProps &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <DateTimePickerInput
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

export default FormDateTimePickerInput;
