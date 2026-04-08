export interface DataItem {
  city: string;
  fuel: string;
  date: string;
  price: number;
}

export const parseCSV = (csvText: string): DataItem[] => {
  const rows = csvText.split("\n").slice(1);

  return rows
    .map((row) => {
      const cols = row.match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);

      if (!cols || cols.length < 7) return null;

      const date = cols[3]?.replace(/"/g, "").trim();
      const fuel = cols[4]?.replace(/"/g, "").trim();
      const city = cols[5]?.replace(/"/g, "").trim();
      const price = parseFloat(cols[6]) || 0;

      return {
        city,
        fuel,
        date,
        price,
      };
    })
    .filter(Boolean) as DataItem[];
};