import { Ref } from "react";
import {
  ScrollerProps,
  TableComponents as TableComponentsType,
} from "react-virtuoso";
import { cn } from "@/components/ui/utils";

const TableComponents = {
  Scroller: function Scroller(
    props: ScrollerProps & { ref?: Ref<HTMLDivElement> }
  ) {
    return (
      <div
        {...props}
        ref={props.ref}
        className={cn(
          "relative overflow-auto rounded-md border bg-card",
          props.className
        )}
      />
    );
  },
  Table: (props: React.ComponentProps<"table">) => (
    <table
      {...props}
      className={cn("w-full caption-bottom text-sm", props.className)}
      style={{
        ...props.style,
        borderCollapse: "separate",
        borderSpacing: 0,
      }}
    />
  ),
  TableHead: ((props: React.ComponentProps<"thead">) => (
    <thead
      {...props}
      className={cn("[&_tr]:border-b", props.className)}
      ref={props.ref}
    />
  )) as unknown as TableComponentsType["TableHead"],
  TableFoot: ((props: React.ComponentProps<"tfoot">) => (
    <tfoot
      {...props}
      className={cn("bg-muted/50 font-medium", props.className)}
    />
  )) as unknown as TableComponentsType["TableFoot"],
  TableRow: (props: React.ComponentProps<"tr">) => <tr {...props} />,
  TableBody: function BodyTable(
    props: React.ComponentProps<"tbody"> & {
      ref?: Ref<HTMLTableSectionElement>;
    }
  ) {
    return <tbody {...props} ref={props.ref} />;
  },
};

export default TableComponents;
