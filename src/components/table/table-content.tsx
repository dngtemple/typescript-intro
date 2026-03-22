import { cn } from "@/utils/cn";

export default function TableContent({ text, className, children }: { text?: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("font-medium text-[0.8125rem] leading-[1.1875rem]", className)}>
      {text && <p>{text}</p>}
      {children && children}
    </div>
  );
}
