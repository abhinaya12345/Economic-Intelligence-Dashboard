import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface DashboardCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const DashboardCard = ({ children, className, hover = true }: DashboardCardProps) => {
  return (
    <div
      className={cn(
        "bg-card rounded-2xl shadow-sm border border-border p-6 transition-transform duration-300",
        hover && "hover:-translate-y-1 hover:shadow-md",
        className
      )}
    >
      {children}
    </div>
  );
};
