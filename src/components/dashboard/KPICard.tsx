import { DashboardCard } from "./DashboardCard";
import { cn } from "@/lib/utils";

interface KPICardProps {
  label: string;
  value: string;
  sublabel?: string;
  valueColor?: "primary" | "destructive" | "success" | "muted";
  className?: string;
}

export const KPICard = ({ label, value, sublabel, valueColor = "primary", className }: KPICardProps) => {
  const colorClasses = {
    primary: "text-primary",
    destructive: "text-destructive",
    success: "text-success",
    muted: "text-muted-foreground",
  };

  return (
    <DashboardCard className={cn("text-center flex flex-col justify-center", className)}>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
        {label}
      </p>
      <p className={cn("text-3xl font-extrabold", colorClasses[valueColor])}>
        {value}
      </p>
      {sublabel && (
        <p className="text-xs text-muted-foreground mt-2">{sublabel}</p>
      )}
    </DashboardCard>
  );
};
