import type { DataItem } from "./parseCSV";

export const getMonthlyAverage = (
  data: DataItem[],
  city: string,
  fuel: string,
  year: string
): number[] => {
  const monthlySum = new Array(12).fill(0);
  const monthlyCount = new Array(12).fill(0);

  data.forEach((item) => {
    const d = new Date(item.date);

    if (
      item.city === city &&
      item.fuel === fuel &&
      d.getFullYear().toString() === year
    ) {
      const month = d.getMonth();
      const price = item.price || 0;

      monthlySum[month] += price;
      monthlyCount[month] += 1;
    }
  });

  return monthlySum.map((sum, i) =>
    monthlyCount[i] ? +(sum / monthlyCount[i]).toFixed(2) : 0
  );
};