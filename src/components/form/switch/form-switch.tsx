"use client";

import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Ref } from "react";

export type SwitchInputProps<T> = {
  label: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  testId?: string;
  keyValue: keyof T;
  options: T[];
  keyExtractor: (option: T) => string;
  renderOption: (option: T) => React.ReactNode;
};

function SwitchInput<T>(
  props: SwitchInputProps<T> & {
    name: string;
    value: T[] | undefined | null;
    onChange: (value: T[]) => void;
    onBlur: () => void;
    ref?: Ref<HTMLDivElement | null>;
  }
) {
  const value = props.value ?? [];

  const toggle = (switchValue: T) => {
    const isExist = value
      .map((option) => option[props.keyValue])
      .includes(switchValue[props.keyValue]);

    const newValue = isExist
      ? value.filter(
          (option) => option[props.keyValue] !== switchValue[props.keyValue]
        )
      : [...value, switchValue];

    props.onChange(newValue);
  };

  return (
    <fieldset ref={props.ref} className="grid gap-3" data-testid={props.testId}>
      <legend
        className="text-sm font-medium"
        data-testid={`${props.testId}-label`}
      >
        {props.label}
      </legend>
      <div className="space-y-3">
        {props.options.map((option) => {
          const kid = props.keyExtractor(option);
          const checked = value
            .map((val) => val[props.keyValue])
            .includes(option[props.keyValue]);
          const sid = `${props.testId}-${kid}`;
          return (
            <div key={kid} className="flex items-center gap-2">
              <Switch
                id={sid}
                checked={checked}
                onCheckedChange={() => toggle(option)}
                disabled={props.disabled || props.readOnly}
                name={props.name}
                data-testid={sid}
              />
              <Label htmlFor={sid} className="font-normal">
                {props.renderOption(option)}
              </Label>
            </div>
          );
        })}
      </div>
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

function FormSwitchInput<
  TFieldValues extends FieldValues = FieldValues,
  T = unknown,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: SwitchInputProps<T> &
    Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue">
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <SwitchInput<T>
          {...field}
          label={props.label}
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

export default FormSwitchInput;
