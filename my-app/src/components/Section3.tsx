import React from "react";
import { Card } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { TrendingUp } from "lucide-react";

// Register chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Section3Props {
  chartData: {
    labels: string[];
    data: number[];
  };
}

const Section3: React.FC<Section3Props> = ({ chartData }) => {
  const data = {
    labels: chartData.labels,
    datasets: [
      {
        label: "Balance Trend",
        data: chartData.data,
        borderColor: "#007bff",
        backgroundColor: "#007bff33",
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: true, position: "top" as const },
    },
  };

  return (
    <Card>
      <Card.Body>
        <div className="d-flex align-items-center mb-3">
          <TrendingUp size={24} className="me-2" />
          <Card.Title className="mb-0">Statistics</Card.Title>
        </div>
        <Line data={data} options={options} />
      </Card.Body>
    </Card>
  );
};

export default Section3;
