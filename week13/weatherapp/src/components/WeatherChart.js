import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

const WeatherChart = ({ data }) => {
  if (!data || data.length === 0) return <p>No graph data</p>;

  const chartData = {
    labels: data.map((item) =>
      new Date(item.dt * 1000).toLocaleTimeString()
    ),
    datasets: [
      {
        label: "Temperature (°C)",
        data: data.map((item) => item.main.temp), // ✅ FIX HERE
        borderColor: "blue",
        fill: false,
      },
    ],
  };

  return (
  <div style={{ width: "100%", maxWidth: "700px" }}>
    <Line data={chartData} />
  </div>
);
};

export default WeatherChart;