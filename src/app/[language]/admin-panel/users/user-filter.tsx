"use client";

import FormMultipleSelectInput from "@/components/form/multiple-select/form-multiple-select";
import { Role, RoleEnum } from "@/services/api/types/role";
import { useTranslation } from "@/services/i18n/client";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { UserFilterType } from "./user-filter-types";

type UserFilterFormData = UserFilterType;

function UserFilter() {
  const { t } = useTranslation("admin-panel-users");
  const router = useRouter();
  const searchParams = useSearchParams();

  const methods = useForm<UserFilterFormData>({
    defaultValues: {
      roles: [],
    },
  });

  const { handleSubmit, reset } = methods;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    const filter = searchParams.get("filter");
    if (filter) {
      setOpen(false);
      const filterParsed = JSON.parse(filter);
      reset(filterParsed);
    }
  }, [searchParams, reset]);

  return (
    <FormProvider {...methods}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="default" aria-expanded={open}>
            {t("admin-panel-users:filter.actions.filter")}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80" align="end">
          <form
            onSubmit={handleSubmit((data) => {
              const sp = new URLSearchParams(window.location.search);
              sp.set("filter", JSON.stringify(data));
              router.push(window.location.pathname + "?" + sp.toString());
              setOpen(false);
            })}
            className="space-y-4"
          >
            <FormMultipleSelectInput<UserFilterFormData, Pick<Role, "id">>
              name="roles"
              testId="roles"
              label={t("admin-panel-users:filter.inputs.role.label")}
              options={[
                {
                  id: RoleEnum.ADMIN,
                },
                {
                  id: RoleEnum.USER,
                },
              ]}
              keyValue="id"
              renderOption={(option) =>
                t(`admin-panel-users:filter.inputs.role.options.${option.id}`)
              }
              renderValue={(values) =>
                values
                  .map((value) =>
                    t(
                      `admin-panel-users:filter.inputs.role.options.${value.id}`
                    )
                  )
                  .join(", ")
              }
            />
            <Button type="submit" className="w-full">
              {t("admin-panel-users:filter.actions.apply")}
            </Button>
          </form>
        </PopoverContent>
      </Popover>
    </FormProvider>
  );
}

export default UserFilter;
