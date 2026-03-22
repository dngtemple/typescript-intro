import type {  ReactNode } from "react";
import {memo} from "react"
import { cn } from "@/utils/cn";

type TableHeadingProps = {
  className?: string;
  title?: string;
  children?: ReactNode;
};

const TableHeading = memo(({ title, className, children }: TableHeadingProps) => {
  return <div className={cn("uppercase font-semibold text-xs text-gray-500 leading-[1.1875rem]", className)}>{children ? children : <p>{title}</p>}</div>;
})

export default TableHeading