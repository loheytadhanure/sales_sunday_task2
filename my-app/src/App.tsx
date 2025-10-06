import React, { useState } from "react";
import Header from "./components/Header";
import Section1 from "./components/Section1";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";

const App: React.FC = () => {
  const [balance, setBalance] = useState(12345);
  const [showModal, setShowModal] = useState(false);

  const [chartData, setChartData] = useState({
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    data: [12000, 12300, 12500, 12700, 13000, 13200],
  });

  const handleRecharge = (amount: number) => {
    const newBalance = balance + amount;
    setBalance(newBalance);

    // Update chart dynamically
    setChartData((prev) => ({
      labels: [...prev.labels, "Now"],
      data: [...prev.data, newBalance],
    }));
  };

  return (
    <>
      <Header />

      <Container fluid className="mt-5 pt-5 text-center">
        {/* Button to open popup */}
        <Button variant="dark" onClick={() => setShowModal(true)}>
          Click Me
        </Button>
      </Container>

      {/* Modal for Recharge Popup */}
      <Modal
        show={showModal}
        onHide={() => setShowModal(false)}
        centered
        size="sm"
      >
        <Modal.Header closeButton>
          <Modal.Title>Recharge Wallet</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Section1 balance={balance} onRecharge={handleRecharge} />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default App;
