---
to: src/app/[language]/admin-panel/<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>/page-content.tsx
---
"use client";

import { RoleEnum } from "@/services/api/types/role";
import withPageRequiredAuth from "@/services/auth/with-page-required-auth";
import { useTranslation } from "@/services/i18n/client";
import { useCallback, useMemo } from "react";
import { useGet<%= h.inflection.transform(name, ['pluralize']) %>ListQuery, <%= h.inflection.camelize(h.inflection.pluralize(name), true) %>QueryKeys } from "./queries/queries";
import { TableVirtuoso } from "react-virtuoso";
import { Progress } from "@/components/ui/progress";
import TableComponents from "@/components/table/table-components";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "@/components/link";
import useConfirmDialog from "@/components/confirm-dialog/use-confirm-dialog";
import removeDuplicatesFromArrayObjects from "@/services/helpers/remove-duplicates-from-array-of-objects";
import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import { <%= name %> } from "@/services/api/types/<%= h.inflection.transform(name, ['underscore', 'dasherize']) %>";
import { useDelete<%= name %>Service } from "@/services/api/services/<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>";

function Actions({ entityItem }: { entityItem: <%= name %> }) {
  const { confirmDialog } = useConfirmDialog();
  const fetchDelete<%= name %> = useDelete<%= name %>Service();
  const queryClient = useQueryClient();
  const { t } = useTranslation("admin-panel-<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>");

  const handleDelete = async () => {
    const isConfirmed = await confirmDialog({
      title: t("confirm.delete.title"),
      message: t("confirm.delete.message"),
    });

    if (isConfirmed) {
      const previousData = queryClient.getQueryData<
        InfiniteData<{ nextPage: number; data: <%= name %>[] }>
      >(<%= h.inflection.camelize(h.inflection.pluralize(name), true) %>QueryKeys.list().key);

      await queryClient.cancelQueries({
        queryKey: <%= h.inflection.camelize(h.inflection.pluralize(name), true) %>QueryKeys.list().key,
      });

      const newData = {
        ...previousData,
        pages: previousData?.pages.map((page) => ({
          ...page,
          data: page?.data.filter((item) => item.id !== entityItem.id),
        })),
      };

      queryClient.setQueryData(<%= h.inflection.camelize(h.inflection.pluralize(name), true) %>QueryKeys.list().key, newData);

      await fetchDelete<%= name %>({
        id: entityItem.id,
      });
    }
  };

  return (
    <div className="flex items-center gap-0">
      <Button size="sm" className="rounded-r-none" asChild>
        <Link
          href={`/admin-panel/<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>/edit/${entityItem.id}`}
          data-testid="edit-button"
        >
          {t("actions.edit")}
        </Link>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="sm"
            className="rounded-l-none border-l px-2"
            aria-label="More actions"
            data-testid="actions-button"
          >
            <ChevronDown className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem
            className="text-destructive focus:text-destructive"
            onClick={handleDelete}
            data-testid="delete-button"
          >
            {t("actions.delete")}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

function <%= h.inflection.transform(name, ['pluralize']) %>PageContent() {
  const { t } = useTranslation("admin-panel-<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>");

  const { data, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useGet<%= h.inflection.transform(name, ['pluralize']) %>ListQuery();

  const handleScroll = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const tableData = useMemo(() => {
    const result = (data?.pages.flatMap((page) => page?.data ?? [])) ?? [];

    return removeDuplicatesFromArrayObjects(result, "id");
  }, [data]);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1
          className="text-3xl font-semibold tracking-tight"
          data-testid="index-page-title"
        >
          {t("title")}
        </h1>
        <Button
          variant="default"
          className="bg-emerald-600 hover:bg-emerald-700"
          asChild
        >
          <Link
            href="/admin-panel/<%= h.inflection.transform(name, ['pluralize', 'underscore', 'dasherize']) %>/create"
            data-testid="add-button"
          >
            {t("actions.create")}
          </Link>
        </Button>
      </div>

      <div className="mb-2">
        <TableVirtuoso
          useWindowScroll
          data={tableData}
          components={TableComponents}
          endReached={handleScroll}
          overscan={20}
          increaseViewportBy={400}
          fixedHeaderContent={() => (
            <>
              <tr className="bg-muted/50 border-b">
                <th className="p-2 text-left text-sm font-medium">
                  {t("table.column1")}
                </th>

                {/* Do not remove this comment. <index-component-head-field />  */}

                <th className="w-[130px] p-2" />
              </tr>
              {isFetchingNextPage && (
                <tr>
                  <td colSpan={10} className="p-0">
                    <Progress className="h-1 rounded-none" value={66} />
                  </td>
                </tr>
              )}
            </>
          )}
          itemContent={(index, item) => (
            <>
              <td className="p-2 align-middle">{item?.id}</td>

              {/* Do not remove this comment. <index-component-body-field />  */}

              <td className="w-[130px] p-2 align-middle text-right">
                {!!item && <Actions entityItem={item} />}
              </td>
            </>
          )}
        />
      </div>
    </div>
  );
}

export default withPageRequiredAuth(<%= h.inflection.transform(name, ['pluralize']) %>PageContent, { roles: [RoleEnum.ADMIN] });
