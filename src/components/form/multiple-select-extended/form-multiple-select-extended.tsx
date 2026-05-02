"use client";

import React, { Ref, useState } from "react";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { ItemProps, ListProps, Virtuoso } from "react-virtuoso";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/components/ui/utils";

export type MultipleSelectExtendedInputProps<T extends object> = {
  label: string;
  error?: string;
  testId?: string;
  disabled?: boolean;
  options: T[];
  renderSelected: (option: T[]) => React.ReactNode;
  renderOption: (option: T) => React.ReactNode;
  keyExtractor: (option: T) => string;
  onEndReached?: () => void;
} & (
  | {
      isSearchable: true;
      searchLabel: string;
      searchPlaceholder: string;
      search: string;
      onSearchChange: (search: string) => void;
    }
  | {
      isSearchable?: false;
    }
);

const VirtuosoComponents = {
  List: React.forwardRef<HTMLDivElement, ListProps>(function VirtList(
    { style, children, ...rest },
    ref
  ) {
    return (
      <div ref={ref} style={style} className="m-0 p-0" {...rest}>
        {children}
      </div>
    );
  }),
  Item: ({ children, ...props }: ItemProps<unknown>) => (
    <div {...props}>{children}</div>
  ),
};

function MultipleSelectExtendedInput<T extends object>(
  props: MultipleSelectExtendedInputProps<T> & {
    name: string;
    value: T[] | null;
    onChange: (value: T[]) => void;
    onBlur: () => void;
    ref?: Ref<HTMLButtonElement | null>;
  }
) {
  const [open, setOpen] = useState(false);
  const valueKeys = props.value?.map(props.keyExtractor) ?? [];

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
            disabled={props.disabled}
            data-testid={props.testId}
            className={cn(
              "h-auto min-h-9 w-full justify-between py-2 font-normal",
              !!props.error && "border-destructive"
            )}
          >
            <span className="truncate text-left">
              {props.value?.length
                ? props.renderSelected(props.value)
                : props.label}
            </span>
            <ChevronDown className="ml-2 size-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-[var(--radix-popover-trigger-width)] p-0"
          align="start"
        >
          {props.isSearchable && (
            <div className="p-2">
              <Input
                placeholder={props.searchPlaceholder}
                value={props.search}
                onChange={(e) => props.onSearchChange?.(e.target.value)}
                aria-label={props.searchLabel}
                autoFocus
                data-testid={`${props.testId}-search`}
              />
            </div>
          )}
          <Virtuoso
            style={{
              height:
                props.options.length <= 6 ? props.options.length * 48 : 320,
            }}
            data={props.options}
            endReached={props.onEndReached}
            components={VirtuosoComponents}
            itemContent={(index, item) => (
              <button
                type="button"
                className={cn(
                  "hover:bg-accent flex w-full items-center px-3 py-2 text-left text-sm",
                  valueKeys.includes(props.keyExtractor(item)) && "bg-accent"
                )}
                onClick={() => {
                  const newValue = props.value
                    ? valueKeys.includes(props.keyExtractor(item))
                      ? props.value.filter(
                          (selectedItem) =>
                            props.keyExtractor(selectedItem) !==
                            props.keyExtractor(item)
                        )
                      : [...props.value, item]
                    : [item];
                  props.onChange(newValue);
                }}
              >
                {item ? props.renderOption(item) : null}
              </button>
            )}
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

function FormMultipleSelectExtendedInput<
  TFieldValues extends FieldValues = FieldValues,
  T extends object = object,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> &
    MultipleSelectExtendedInputProps<T>
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <MultipleSelectExtendedInput<T>
          {...field}
          isSearchable={props.isSearchable}
          label={props.label}
          error={fieldState.error?.message}
          disabled={props.disabled}
          testId={props.testId}
          options={props.options}
          renderOption={props.renderOption}
          renderSelected={props.renderSelected}
          keyExtractor={props.keyExtractor}
          search={props.isSearchable ? props.search : ""}
          onSearchChange={
            props.isSearchable ? props.onSearchChange : () => undefined
          }
          onEndReached={props.isSearchable ? props.onEndReached : undefined}
          searchLabel={props.isSearchable ? props.searchLabel : ""}
          searchPlaceholder={props.isSearchable ? props.searchPlaceholder : ""}
        />
      )}
    />
  );
}

export default FormMultipleSelectExtendedInput;
