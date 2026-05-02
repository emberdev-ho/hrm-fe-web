"use client";

import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import React, { ChangeEvent, Ref, useId, useState } from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { cn } from "@/components/ui/utils";

export type TextInputProps = {
  label: string;
  type?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string;
  testId?: string;
  autoComplete?: string;
  multiline?: boolean;
  minRows?: number;
  maxRows?: number;
  size?: "small" | "medium";
};

function TextInput(
  props: TextInputProps & {
    name: string;
    value: string;
    onChange: (
      value: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => void;
    onBlur: () => void;
    ref?: Ref<HTMLDivElement | null>;
  }
) {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const reactId = useId();
  const id = `field-${props.name}-${reactId}`;
  const isPassword = props.type === "password";
  const inputType =
    isPassword && isShowPassword ? "text" : (props.type ?? "text");

  const sizeClass = props.size === "small" ? "h-8" : undefined;

  return (
    <div ref={props.ref} className="grid gap-2">
      <Label htmlFor={id}>{props.label}</Label>
      {props.multiline ? (
        <Textarea
          id={id}
          name={props.name}
          value={props.value}
          onChange={props.onChange}
          onBlur={props.onBlur}
          disabled={props.disabled}
          readOnly={props.readOnly}
          autoFocus={props.autoFocus}
          autoComplete={props.autoComplete}
          rows={props.minRows ?? 3}
          data-testid={props.testId}
          className={cn(sizeClass, !!props.error && "border-destructive")}
          aria-invalid={!!props.error}
        />
      ) : (
        <div className="relative">
          <Input
            id={id}
            name={props.name}
            value={props.value}
            onChange={props.onChange}
            onBlur={props.onBlur}
            disabled={props.disabled}
            readOnly={props.readOnly}
            autoFocus={props.autoFocus}
            type={inputType}
            autoComplete={props.autoComplete}
            data-testid={props.testId}
            className={cn(
              "pr-10",
              sizeClass,
              !!props.error && "border-destructive"
            )}
            aria-invalid={!!props.error}
          />
          {isPassword && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute top-0 right-0 size-9"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setIsShowPassword((s) => !s)}
              aria-label={isShowPassword ? "Hide password" : "Show password"}
            >
              {isShowPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          )}
        </div>
      )}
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

function FormTextInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> &
    TextInputProps
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <TextInput
          {...field}
          label={props.label}
          autoFocus={props.autoFocus}
          type={props.type}
          error={fieldState.error?.message}
          disabled={props.disabled}
          readOnly={props.readOnly}
          testId={props.testId}
          multiline={props.multiline}
          minRows={props.minRows}
          maxRows={props.maxRows}
          size={props.size}
        />
      )}
    />
  );
}

export default FormTextInput;
