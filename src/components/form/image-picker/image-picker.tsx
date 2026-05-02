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

export type ImagePickerProps = {
  error?: string;
  onChange: (value: FileEntity | null) => void;
  onBlur: () => void;
  value?: FileEntity;
  disabled?: boolean;
  testId?: string;
  label?: React.ReactNode;
};

function ImagePicker(props: ImagePickerProps) {
  const { onChange } = props;
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const fetchFileUpload = useFileUploadService();
  const onDrop = useCallback(
    async (acceptedFiles: File[]) => {
      setIsLoading(true);
      const { status, data } = await fetchFileUpload(acceptedFiles[0]);
      if (status === HTTP_CODES_ENUM.CREATED) {
        onChange(data.file);
      }
      setIsLoading(false);
    },
    [fetchFileUpload, onChange]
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

  const removeImageHandle = (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) => {
    event.stopPropagation();
    onChange(null);
  };

  return (
    <div
      {...getRootProps()}
      className="border-border hover:border-foreground relative mt-2 flex cursor-pointer flex-col items-center rounded-md border border-dashed p-4 transition-colors"
    >
      {isDragActive && (
        <div className="absolute inset-0 z-[1] flex items-start justify-center bg-black/50 pt-10">
          <p className="text-lg font-bold text-white">
            {t("common:formInputs.singleImageInput.dropzoneText")}
          </p>
        </div>
      )}
      {props?.value ? (
        <div className="relative w-full max-w-md overflow-hidden">
          <div className="group relative">
            <div className="absolute inset-0 z-[1] flex items-center justify-center bg-black/70 opacity-0 transition-opacity group-hover:opacity-100">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
                onClick={removeImageHandle}
              >
                <X className="size-10" />
              </Button>
            </div>
            <img
              src={props.value.path}
              loading="lazy"
              alt=""
              className="max-h-64 w-full object-contain"
            />
          </div>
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
            : t("common:formInputs.singleImageInput.selectFile")}
        </label>
      </div>

      <p className="text-muted-foreground mt-2 text-sm">
        {t("common:formInputs.singleImageInput.dragAndDrop")}
      </p>

      {props.error && (
        <p className="text-destructive mt-2 text-sm">{props.error}</p>
      )}
    </div>
  );
}

function FormImagePicker<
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
        <ImagePicker
          onChange={field.onChange}
          onBlur={field.onBlur}
          value={field.value}
          error={fieldState.error?.message}
          disabled={props.disabled}
          testId={props.testId}
          label={props.label}
        />
      )}
    />
  );
}

export default FormImagePicker;
