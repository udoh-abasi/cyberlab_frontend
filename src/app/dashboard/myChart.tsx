"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useMemo } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function BarChart() {
  const data = useMemo(
    () => ({
      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sept",
        "Oct",
        "Nov",
        "Dec",
      ], // x axis
      datasets: [
        {
          label: "Income",
          data: [12, 36, 28, 18, 33, 25, 40, 14, 22, 38, 30, 19],
          backgroundColor: "rgba(255, 192, 203)",

          barPercentage: 0.6,
          borderRadius: {
            topLeft: 1,
            topRight: 1,
          },
        },

        {
          label: "Expenses",
          data: [25, 17, 39, 21, 29, 13, 35, 20, 31, 11, 27, 16],
          backgroundColor: "rgba(78, 100, 246, 1)",
          barPercentage: 0.6,
        },
      ],
    }),
    []
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" as const },
        title: { display: true, text: "Money Flow" },
      },
    }),
    []
  );

  return (
    <div className="relative w-full min-[870px]:max-w-xl min-[1020px]:max-w-full h-[400px] mb-4 p-4">
      <Bar data={data} options={options} />
    </div>
  );
}
