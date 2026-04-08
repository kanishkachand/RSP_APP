import { useEffect, useRef } from "react";
import * as echarts from "echarts";

interface Props {
  data: number[];
}

const Chart = ({ data }: Props) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option = {
      title: {
        text: "Monthly Average RSP",
      },
      tooltip: {},
      xAxis: {
        type: "category",
        data: [
          "Jan", "Feb", "Mar", "Apr", "May", "Jun",
          "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
        ],
      },
      yAxis: {
          type: 'value',
      name: 'Price',
      min: 60,
      max: 120,
      axisLabel: {
        formatter: '{value} ₹'
      }
      },
      series: [
        {
          type: "bar",
          data,
        },
      ],
    };

    chart.setOption(option);

    return () => {
      chart.dispose();
    };
  }, [data]);

  return <div ref={chartRef} style={{ height: "400px" }} />;
};

export default Chart;