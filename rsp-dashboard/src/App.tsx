import { useEffect, useState } from "react";
import Dropdown from "./components/Dropdown";
import Chart from "./components/Chart";
import type { DataItem } from "./utils/parseCSV";
import { parseCSV } from "./utils/parseCSV";
import { getMonthlyAverage } from "./utils/processData";

const App = () => {
  const [data, setData] = useState<DataItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState("Delhi");
  const [fuel, setFuel] = useState("Petrol");
  const [year, setYear] = useState("2025");

  useEffect(() => {
    fetch("/rspData.csv")
      .then((res) => res.text())
      .then((text) => {
        const parsedData = parseCSV(text);
        setData(parsedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading CSV:", err);
        setLoading(false);
      });
  }, []);

  const chartData = getMonthlyAverage(data, city, fuel, year);

  if (loading) return <p>Loading data...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>RSP Dashboard</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <Dropdown label="City" options={["Delhi", "Mumbai", "Chennai", "Kolkata"]} value={city} onChange={setCity} />
        <Dropdown label="Fuel" options={["Petrol", "Diesel"]} value={fuel} onChange={setFuel} />
        <Dropdown label="Year" options={["2025","2024","2023","2022","2021","2020"]} value={year} onChange={setYear} />
      </div>

      <Chart data={chartData} />
    </div>
  );
};

export default App;