import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { DashboardCard } from "./DashboardCard";

interface CapacityDonutProps {
  value: number;
  label: string;
}

export const CapacityDonut = ({ value, label }: CapacityDonutProps) => {
  const data = [
    { name: "Filled", value: value },
    { name: "Empty", value: 100 - value },
  ];

  return (
    <DashboardCard className="h-full flex flex-col">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground text-center mb-4">
        {label}
      </p>
      <div className="flex-1 min-h-[200px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="70%"
              outerRadius="90%"
              paddingAngle={0}
              dataKey="value"
              startAngle={90}
              endAngle={-270}
            >
              <Cell fill="hsl(var(--primary))" />
              <Cell fill="hsl(var(--muted))" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-foreground">{value.toFixed(0)}%</span>
        </div>
      </div>
    </DashboardCard>
  );
};
