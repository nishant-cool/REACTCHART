import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function LineChart() {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7"
    )
      .then((res) => res.json())
      .then((result) => {
        const prices = result.prices;

        const labels = prices.map((item) =>
          new Date(item[0]).toLocaleDateString()
        );

        const values = prices.map((item) => item[1]);

        setChartData({
          labels,
          datasets: [
            {
              label: "Bitcoin Price (USD)",
              data: values,
              borderColor: "rgb(75, 192, 192)",
              backgroundColor: "rgba(75, 192, 192, 0.2)",
              tension: 0.3,
            },
          ],
        });
      })
      .catch((err) => console.error(err));
  }, []);

  if (!chartData) return <p>Loading chart...</p>;

  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <h2>Bitcoin Price Trend (Last 7 Days)</h2>
      <Line data={chartData} />
    </div>
  );
}

export default LineChart;
