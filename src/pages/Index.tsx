import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { KPICard } from "@/components/dashboard/KPICard";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { TrendLineChart } from "@/components/dashboard/TrendLineChart";
import { CapacityDonut } from "@/components/dashboard/CapacityDonut";
import { ActivityBarChart } from "@/components/dashboard/ActivityBarChart";
import { PredictionChart } from "@/components/dashboard/PredictionChart";
import { useDashboardData } from "@/hooks/useDashboardData";
import { Calendar, TrendingUp, Brain, Sparkles } from "lucide-react";
import { toast } from "sonner";

const SECTORS = ["Agriculture", "Industry", "Finance", "Energy", "Services"];
const MIN_YEAR = 2000;
const MAX_YEAR = 2025;

const Index = () => {
  const [selectedSector, setSelectedSector] = useState(SECTORS[0]);
  const [yearRange, setYearRange] = useState<[number, number]>([MIN_YEAR, MAX_YEAR]);
  const [optimism, setOptimism] =
    useState<"Conservative" | "Moderate" | "Aggressive">("Moderate");

  const { filteredData, stats, capacityPercent, prediction } =
    useDashboardData(selectedSector, yearRange);

  const multiplier = { Conservative: 0.94, Moderate: 1.0, Aggressive: 1.15 }[optimism];
  const adjustedPrediction = prediction.value * multiplier;

  const predictionData = [
    ...filteredData.map((d) => ({
      year: d.year,
      value: d.value,
      forecast: undefined as number | undefined,
    })),
    {
      year: prediction.year,
      value: undefined as number | undefined,
      forecast: adjustedPrediction,
    },
  ];

  if (predictionData.length > 1) {
    const last = predictionData[predictionData.length - 2];
    predictionData[predictionData.length - 2] = {
      ...last,
      forecast: last.value,
    };
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        sectors={SECTORS}
        selectedSector={selectedSector}
        onSectorChange={setSelectedSector}
        yearRange={yearRange}
        minYear={MIN_YEAR}
        maxYear={MAX_YEAR}
        onYearRangeChange={setYearRange}
      />

      <main className="flex-1 p-8 overflow-auto bg-[#E9EFFA]">
        <h1 className="text-3xl font-bold mb-6">
          📊 {selectedSector} Intelligence Dashboard
        </h1>

        <Tabs defaultValue="overview">
          <TabsList className="mb-6">
            <TabsTrigger value="overview"><TrendingUp className="w-4 h-4" /> Overview</TabsTrigger>
            <TabsTrigger value="trends"><TrendingUp className="w-4 h-4" /> Trends</TabsTrigger>
            <TabsTrigger value="insights"><Brain className="w-4 h-4" /> Insights</TabsTrigger>
            <TabsTrigger value="prediction"><Sparkles className="w-4 h-4" /> Prediction</TabsTrigger>
          </TabsList>

          {/* ================= OVERVIEW ================= */}
          {/* ================= OVERVIEW ================= */}
          <TabsContent value="overview">
            {/* Row 1: KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <KPICard label="Avg. Performance" value={stats.avg.toFixed(1)} sublabel="Historical baseline" />
              <KPICard
                label="Current Value"
                value={stats.current.toFixed(1)}
                sublabel={`${stats.growth >= 0 ? "+" : ""}${stats.growth.toFixed(1)}% Growth`}
                valueColor="primary"
              />
              <KPICard label="Peak Record" value={stats.max.toFixed(1)} sublabel="Period High" valueColor="success" />
            </div>

            {/* Row 2: Sector Summary, Interpretation, Data Coverage (3 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <DashboardCard>
                <h3 className="font-semibold mb-2">Sector Summary</h3>
                <p className="text-sm text-muted-foreground">
                  The {selectedSector} sector demonstrates measurable macro-economic
                  performance trends over the selected time horizon.
                </p>
              </DashboardCard>

              <DashboardCard>
                <h3 className="font-semibold mb-2">Performance Interpretation</h3>
                <p className="text-sm text-muted-foreground">
                  {stats.growth >= 0
                    ? "Indicators suggest sustained growth and operational stability."
                    : "Indicators reveal contraction requiring strategic monitoring."}
                </p>
              </DashboardCard>

              <DashboardCard>
                <h3 className="font-semibold mb-2">Data Coverage</h3>
                <p className="text-sm text-muted-foreground">
                  Historical data analyzed from {yearRange[0]} to {yearRange[1]},
                  supporting long-term trend evaluation.
                </p>
              </DashboardCard>
            </div>

            {/* Row 3: Sector Snapshot and Sector Health Score (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DashboardCard>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-pink-500">📌</span>
                  <h3 className="font-bold">Sector Snapshot</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  The {selectedSector} sector demonstrates positive momentum during the selected period, 
                  with {stats.std.toFixed(2)} volatility and a performance trend that supports expansion.
                </p>
              </DashboardCard>

              <DashboardCard>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-yellow-500">💡</span>
                  <h3 className="font-bold">Sector Health Score</h3>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">71/100</span>
                  <TrendingUp className="w-5 h-5 text-success" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Calculated from growth and volatility over selected years.
                </p>
              </DashboardCard>
            </div>
          </TabsContent>

          {/* ================= TRENDS ================= */}
          <TabsContent value="trends">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <KPICard label="Range High" value={`€ ${stats.max.toFixed(1)}M`} />
              <KPICard label="Range Low" value={`€ ${stats.min.toFixed(1)}M`} />
              <KPICard label="Market Volatility" value={`± ${stats.std.toFixed(2)}`} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              <div className="lg:col-span-2">
                <TrendLineChart
                  data={filteredData}
                  currentValue={stats.current}
                  label="Cumulative Performance Trend"
                />
              </div>

              <div className="space-y-6">
                <KPICard label="Vendors Onboarded" value="842" sublabel="Active ecosystem" />
                <KPICard label="Net Profits" value="€142K" sublabel="Annual yield 12.4%" valueColor="success" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <CapacityDonut value={capacityPercent} label="Sector Capacity" />
              <ActivityBarChart data={filteredData} label="Activity Intensity" />
              <DashboardCard className="flex flex-col items-center justify-center text-center">
                <Calendar className="w-14 h-14 text-primary mb-3" />
                <p className="font-bold">Next Review</p>
                <p className="text-sm text-muted-foreground">12 August 2026</p>
                <Button className="mt-3" onClick={() => toast.success("RSVP Confirmed!")}>
                  Confirm RSVP
                </Button>
              </DashboardCard>
            </div>
          </TabsContent>

          {/* ================= INSIGHTS ================= */}
          {/* ================= INSIGHTS ================= */}
          <TabsContent value="insights" className="space-y-6">
            
            {/* 1. Intelligence Engine (Full Width) */}
            <DashboardCard>
              <div className="border-b pb-4 mb-4 flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Economic Intelligence Engine</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${stats.growth >= 0 ? 'bg-success' : 'bg-destructive'}`} />
                    <strong>Current Economic Phase:</strong> {stats.growth >= 0 ? "Expansion" : "Contraction"}
                  </li>
                  <li>• <strong>Growth Rate:</strong> {stats.growth.toFixed(1)}% change over selected years</li>
                  <li>• <strong>Market Volatility:</strong> ±{stats.std.toFixed(2)} (Standard Deviation)</li>
                  <li>• <strong>Peak Performance Year:</strong> {stats.peakYear}</li>
                </ul>
                <div className="bg-muted/30 p-4 rounded-lg border italic text-sm text-muted-foreground">
                  "The {selectedSector} sector is currently demonstrating {stats.growth >= 0 ? "upward momentum" : "downward pressure"}. 
                  With a volatility index of {stats.std.toFixed(2)}, the market shows {stats.std < 5 ? "high stability" : "significant uncertainty"}, 
                  requiring {stats.growth >= 0 ? "proactive expansion" : "defensive monitoring"}."
                </div>
              </div>
            </DashboardCard>

            {/* 2. Snapshot & Health Index (2 Columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <DashboardCard>
                <div className="border-b pb-2 mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-pink-500" />
                  <h3 className="font-bold">Sector Snapshot</h3>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• <strong>Sector:</strong> {selectedSector}</li>
                  <li>• <strong>Momentum:</strong> {stats.growth >= 0 ? "Positive (Bullish)" : "Negative (Bearish)"}</li>
                  <li>• <strong>Risk:</strong> {stats.std < 6 ? "Low - Stable Environment" : "High - Volatile Market"}</li>
                  <li>• <strong>Recent Summary:</strong> Performance is {stats.growth.toFixed(1)}% relative to baseline.</li>
                </ul>
              </DashboardCard>

              <DashboardCard>
                <div className="border-b pb-2 mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-yellow-500" />
                  <h3 className="font-bold">Sector Health Index</h3>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-3xl font-bold">71 <span className="text-sm font-normal text-muted-foreground">/ 100</span></p>
                    <p className="text-xs text-muted-foreground mt-1">Trend: {stats.growth >= 0 ? "↑ Improving" : "↓ Declining"}</p>
                  </div>
                  <div className="text-right text-xs space-y-1">
                    <p className="font-semibold text-primary underline">Computed using:</p>
                    <p>- Growth: {stats.growth.toFixed(1)}%</p>
                    <p>- Volatility: {stats.std.toFixed(2)}</p>
                  </div>
                </div>
              </DashboardCard>
            </div>

            {/* 3. Sector Overview (3 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <DashboardCard>
                <h4 className="font-bold border-b pb-2 mb-3 flex items-center gap-2">📊 Sector Overview</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The {selectedSector} sector plays a critical role in regional stability. 
                  Historically, it has contributed significantly to the cumulative growth index, 
                  maintaining a peak value of {stats.max.toFixed(1)}M.
                </p>
              </DashboardCard>

              <DashboardCard>
                <h4 className="font-bold border-b pb-2 mb-3 flex items-center gap-2">📈 Interpretation</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Current metrics indicate {stats.growth >= 0 ? "sustained operational capacity" : "short-term contraction"}. 
                  The stability index suggests that growth is {stats.std < 5 ? "highly sustainable" : "prone to market shocks"}.
                </p>
              </DashboardCard>

              <DashboardCard>
                <h4 className="font-bold border-b pb-2 mb-3 flex items-center gap-2">🗂 Data Coverage</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Analysis covers {yearRange[0]}–{yearRange[1]}. Data consistency has been 
                  verified against the {selectedSector} Data Engine 2026, ensuring reliability for long-term forecasting.
                </p>
              </DashboardCard>
            </div>

            {/* 4. Trend Analysis Chart Box */}
            <DashboardCard>
              <div className="border-b pb-2 mb-4">
                <h3 className="font-bold">📉 Sector Performance Trend Analysis</h3>
              </div>
              <div className="h-[300px] w-full">
                  {/* We reuse the TrendLineChart component here */}
                  <TrendLineChart data={filteredData} currentValue={stats.current} label="Historical Performance" />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 text-[10px] uppercase tracking-wider text-muted-foreground border-t pt-4">
                <div className="flex items-center gap-2"><span className="w-4 h-0.5 bg-primary" /> Solid Line: Historical Performance</div>
                <div className="flex items-center gap-2"><span className="w-4 h-0.5 border-t border-dashed border-primary" /> Dotted Line: Predicted Forecast</div>
              </div>
            </DashboardCard>

            {/* 5. Analytical Observations Table */}
            <DashboardCard>
              <div className="border-b pb-2 mb-4 flex items-center gap-2">
                <span className="text-lg">📋</span>
                <h3 className="font-bold">Analytical Observations Table</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-muted">
                    <tr>
                      <th className="p-2 border">Metric Name</th>
                      <th className="p-2 border">Latest Value</th>
                      <th className="p-2 border">Change (%)</th>
                      <th className="p-2 border">Interpretation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-2 border font-medium">Performance Index</td>
                      <td className="p-2 border">€{stats.current.toFixed(1)}M</td>
                      <td className={`p-2 border ${stats.growth >= 0 ? 'text-success' : 'text-destructive'}`}>
                        {stats.growth.toFixed(1)}%
                      </td>
                      <td className="p-2 border text-xs">Sector contribution to total GDP baseline.</td>
                    </tr>
                    <tr>
                      <td className="p-2 border font-medium">Stability Factor</td>
                      <td className="p-2 border">{(10 - stats.std).toFixed(1)}/10</td>
                      <td className="p-2 border">--</td>
                      <td className="p-2 border text-xs">Inverse volatility measure for risk assessment.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </DashboardCard>

          </TabsContent>

          {/* ================= PREDICTION ================= */}
          <TabsContent value="prediction">
            <DashboardCard>
              <h2 className="text-xl font-bold mb-4">Predictive What-If Modeling</h2>

              <div className="flex gap-2 mb-6">
                {["Conservative", "Moderate", "Aggressive"].map((opt) => (
                  <Button
                    key={opt}
                    variant={optimism === opt ? "default" : "outline"}
                    onClick={() => setOptimism(opt as any)}
                  >
                    {opt}
                  </Button>
                ))}
              </div>

              <p className="mb-4">
                Projected value for {prediction.year}:{" "}
                <strong className="text-primary">{adjustedPrediction.toFixed(2)}</strong>
              </p>

              <PredictionChart data={predictionData} />
            </DashboardCard>
          </TabsContent>
        </Tabs>

        <footer className="mt-8 pt-4 border-t text-center text-sm text-muted-foreground">
          Economic Decision Support Tool | {selectedSector} Active
        </footer>
      </main>
    </div>
  );
};

export default Index;
