import { useMemo } from "react";

interface DataPoint {
  year: number;
  value: number;
}

export const useDashboardData = (sector: string, yearRange: [number, number]) => {
  const fullData = useMemo(() => {
    // Generate synthetic data based on sector
    const years = Array.from({ length: 26 }, (_, i) => 2000 + i);
    const seedMultiplier = sector.charCodeAt(0);
    
    return years.map((year, i) => ({
      year,
      value: 120 + i * 2.1 + Math.sin(i + seedMultiplier) * 15,
    }));
  }, [sector]);

  const filteredData = useMemo(() => {
    return fullData.filter(
      (d) => d.year >= yearRange[0] && d.year <= yearRange[1]
    );
  }, [fullData, yearRange]);

  const stats = useMemo(() => {
    if (filteredData.length === 0) {
      return { avg: 0, current: 0, max: 0, min: 0, std: 0, growth: 0, peakYear: 0 };
    }

    const values = filteredData.map((d) => d.value);
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    const current = values[values.length - 1];
    const max = Math.max(...values);
    const min = Math.min(...values);
    const first = values[0];
    const growth = ((current - first) / first) * 100;
    
    const variance = values.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) / values.length;
    const std = Math.sqrt(variance);
    
    const peakYear = filteredData.find((d) => d.value === max)?.year || 0;

    return { avg, current, max, min, std, growth, peakYear };
  }, [filteredData]);

  const capacityPercent = useMemo(() => {
    if (fullData.length === 0) return 0;
    const fullMax = Math.max(...fullData.map((d) => d.value));
    return Math.min((stats.avg / fullMax) * 100, 100);
  }, [fullData, stats.avg]);

  const prediction = useMemo(() => {
    if (filteredData.length < 2) return { value: 0, year: 0 };
    
    // Simple linear regression
    const n = filteredData.length;
    const sumX = filteredData.reduce((sum, d) => sum + d.year, 0);
    const sumY = filteredData.reduce((sum, d) => sum + d.value, 0);
    const sumXY = filteredData.reduce((sum, d) => sum + d.year * d.value, 0);
    const sumX2 = filteredData.reduce((sum, d) => sum + d.year * d.year, 0);
    
    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;
    
    const futureYear = Math.max(...filteredData.map((d) => d.year)) + 1;
    const predictedValue = slope * futureYear + intercept;
    
    return { value: predictedValue, year: futureYear };
  }, [filteredData]);

  return {
    fullData,
    filteredData,
    stats,
    capacityPercent,
    prediction,
  };
};
