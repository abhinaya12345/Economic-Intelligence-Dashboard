import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { DashboardCard } from "./DashboardCard";

interface DataPoint {
  year: number;
  value: number;
}

interface ActivityBarChartProps {
  data: DataPoint[];
  label: string;
}

export const ActivityBarChart = ({ data, label }: ActivityBarChartProps) => {
  return (
    <DashboardCard className="h-full flex flex-col">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground text-center mb-4">
        {label}
      </p>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis 
              dataKey="year" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Bar 
              dataKey="value" 
              fill="hsl(var(--primary) / 0.3)" 
              radius={[4, 4, 0, 0]}
              cursor="pointer"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </DashboardCard>
  );
};
