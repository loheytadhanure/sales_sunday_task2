// pages/Dashboard.tsx
import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import Section1 from "../components/Section1";

import Section3 from "../components/Section3";

const Dashboard: React.FC = () => {
  const [balance, setBalance] = useState(12345);

  const [chartData, setChartData] = useState({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [12000, 12300, 12500, 12700, 13000, 13200],
  });

  const handleRecharge = (amount: number) => {
    const newBalance = balance + amount;
    setBalance(newBalance);

    // update chart data dynamically
    setChartData((prev) => ({
      labels: [...prev.labels, "Now"],
      data: [...prev.data, newBalance],
    }));
  };

  return (
    <div className="container mt-5 pt-5">
      <Row className="mb-4">
        <Col md={6}>
          <Section1 balance={balance} onRecharge={handleRecharge}/>
        </Col>
        <Col md={6}>
          <Section3 chartData = {} /> //check this
        </Col>
      </Row>

      <Row>
        <Col>
          <Section3 chartData={chartData} />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
