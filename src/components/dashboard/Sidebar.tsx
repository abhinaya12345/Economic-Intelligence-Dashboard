import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { BarChart3 } from "lucide-react";

interface SidebarProps {
  sectors: string[];
  selectedSector: string;
  onSectorChange: (sector: string) => void;
  yearRange: [number, number];
  minYear: number;
  maxYear: number;
  onYearRangeChange: (range: [number, number]) => void;
}

export const Sidebar = ({
  sectors,
  selectedSector,
  onSectorChange,
  yearRange,
  minYear,
  maxYear,
  onYearRangeChange,
}: SidebarProps) => {
  return (
    <aside className="w-64 bg-[#DCE9FF] min-h-screen p-6 flex flex-col text-white">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <BarChart3 className="w-8 h-8 text-primary" />
        <span className="text-xl font-bold text-black">Dashboard</span>
      </div>

      <div className="space-y-8">

        {/* Control Panel */}
        <div>
          <label className="text-lg font-bold text-gray-900 mb-2 block">
            📊 Control Panel
          </label>
        </div>

        {/* Sector Select */}
        <div>
          <label className="text-lg font-bold text-gray-900 mb-2 block">
            Economic Sector
          </label>

          <Select value={selectedSector} onValueChange={onSectorChange}>
            <SelectTrigger className="bg-slate-900 border border-slate-700 text-white">
              <SelectValue className="text-white" />
            </SelectTrigger>

            <SelectContent className="bg-slate-900 border border-slate-700">
              {sectors.map((sector) => (
                <SelectItem
                  key={sector}
                  value={sector}
                  className="text-white focus:bg-slate-700"
                >
                  {sector}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Timeframe */}
        <div>
          <label className="text-lg font-bold text-gray-900 mb-4 block">
            Analysis Timeframe
          </label>

          <div className="px-1">
            <Slider
              value={yearRange}
              min={minYear}
              max={maxYear}
              step={1}
              onValueChange={(value) =>
                onYearRangeChange(value as [number, number])
              }
              className="mb-3"
            />

            <div className="flex justify-between text-base text-gray-900 font-bold">
              <span>{yearRange[0]}</span>
              <span>{yearRange[1]}</span>
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
};
