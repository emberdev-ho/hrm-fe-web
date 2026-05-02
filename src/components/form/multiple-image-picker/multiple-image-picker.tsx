"use client";

import { useFileUploadService } from "@/services/api/services/files";
import { FileEntity } from "@/services/api/types/file-entity";
import HTTP_CODES_ENUM from "@/services/api/types/http-codes";
import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
} from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Button, buttonVariants } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/components/ui/utils";

export type MultipleImagePickerProps = {
  error?: string;
  onChange: (value: FileEntity[] | null) => void;
  onBlur: () => void;
  value?: FileEntity[];
  disabled?: boolean;
  testId?: string;
  label?: React.ReactNode;
};

function MultipleImagePicker(props: MultipleImagePickerProps) {
  const { onChange, value } = props;
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const fetchFileUpload = useFileUploadService();
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setIsLoading(true);
      const { status, data } = await fetchFileUpload(acceptedFiles[0]);
      if (status === HTTP_CODES_ENUM.CREATED) {
        onChange([...(value ?? []), data.file]);
      }
      setIsLoading(false);
    },
    [fetchFileUpload, onChange, value]
  );
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
      "image/jpg": [],
      "image/webp": [],
    },
    maxFiles: 1,
    maxSize: 1024 * 1024 * 2,
    disabled: isLoading || props.disabled,
  });

  const removeImageHandle =
    (id: FileEntity["id"]) =>
    (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      event.stopPropagation();
      onChange(value?.filter((item) => item.id !== id) ?? []);
    };

  return (
    <div
      {...getRootProps()}
      className="border-border hover:border-foreground relative mt-2 flex cursor-pointer flex-col items-center rounded-md border border-dashed p-4 transition-colors"
    >
      {isDragActive && (
        <div className="absolute inset-0 z-[1] flex items-start justify-center bg-black/50 pt-10">
          <p className="text-lg font-bold text-white">
            {t("common:formInputs.multipleImageInput.dropzoneText")}
          </p>
        </div>
      )}
      {props?.value?.length ? (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {props.value.map((item) => (
            <div key={item.id} className="group relative overflow-hidden">
              <div className="absolute inset-0 z-[1] flex items-center justify-center bg-black/70 opacity-0 transition-opacity group-hover:opacity-100">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-white/10"
                  onClick={removeImageHandle(item.id)}
                >
                  <X className="size-10" />
                </Button>
              </div>
              <img
                src={item.path}
                loading="lazy"
                alt=""
                className="h-64 w-full object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-2">
        <label
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "inline-flex cursor-pointer items-center justify-center",
            (isLoading || props.disabled) && "pointer-events-none opacity-50"
          )}
          data-testid={props.testId}
          onClick={(e) => e.stopPropagation()}
        >
          <input {...getInputProps()} className="sr-only" />
          {isLoading
            ? t("common:loading")
            : t("common:formInputs.multipleImageInput.selectFile")}
        </label>
      </div>

      <p className="text-muted-foreground mt-2 text-sm">
        {t("common:formInputs.multipleImageInput.dragAndDrop")}
      </p>

      {props.error && (
        <p className="text-destructive mt-2 text-sm">{props.error}</p>
      )}
    </div>
  );
}

function FormMultipleImagePicker<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: Pick<ControllerProps<TFieldValues, TName>, "name" | "defaultValue"> & {
    disabled?: boolean;
    testId?: string;
    label?: React.ReactNode;
  }
) {
  return (
    <Controller
      name={props.name}
      defaultValue={props.defaultValue}
      render={({ field, fieldState }) => (
        <MultipleImagePicker
          onChange={field.onChange}
          onBlur={field.onBlur}
          value={field.value}
          error={fieldState.error?.message}
          disabled={props.disabled}
          label={props.label}
          testId={props.testId}
        />
      )}
    />
  );
}

export default FormMultipleImagePicker;
