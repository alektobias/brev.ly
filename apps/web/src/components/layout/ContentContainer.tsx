import type { ReactNode } from "react";
import { cn } from "../../lib/utils";

interface ContentContainerProps {
  children: ReactNode;
  className?: string;
}

export function ContentContainer({ children, className }: ContentContainerProps) {
  return (
    <div
      className={cn(
        "w-full max-w-[980px] mx-auto grid grid-cols-10 gap-5 px-3 lg:px-0",
        className
      )}
    >
      {children}
    </div>
  );
}
