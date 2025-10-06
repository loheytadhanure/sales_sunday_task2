
import React, { useState, useEffect } from "react";
import { Card, Button } from "react-bootstrap";
import axios from "axios";

const rechargePlans = [100, 200, 500, 1000, 5000, 10000, 20000];

interface RechargeCardProps {
  balance: number;
  onRecharge: (amount: number) => void;
}

const RechargeCard: React.FC<RechargeCardProps> = ({ balance, onRecharge }) => {
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  // Load Razorpay script dynamically
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) document.body.removeChild(script);
    };
  }, []);

  const handleCheckout = async () => {
    if (!selectedPlan) {
      alert("Please select a recharge amount first.");
      return;
    }

    try {
      // Step 1: Call backend to create order
      const { data } = await axios.post("http://localhost:5000/api/wallet/recharge/initiate", {
        userId: "sha256", 
        amount: selectedPlan,
      });

      // Step 2: Setup Razorpay Checkout with order_id from backend
      const options = {
        key: "rzp_test_RKO7g4y4mziRKp", 
        amount: data.amount,
        currency: data.currency,
        name: "My Wallet",
        description: `Wallet Recharge - ₹${selectedPlan}`,
        order_id: data.order_id, // coming from backend
        handler: async function (response: any) {
          // Step 3: Call backend verify API
          await axios.post("http://localhost:5000/api/wallet/recharge/verify", {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
            userId: data.userId,
          });
          console.log(response.data);

          alert(`Recharge successful! ₹${selectedPlan} added to your wallet.`);
          onRecharge(selectedPlan);
        },
        prefill: {
          name: "Loheyta Dhanure",
          email: "loheyta@example.com",
          contact: "9999999999",
        },
        theme: { color: "#000000" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <Card
      className="p-1 shadow-sm text-center"
      style={{
        maxWidth: "400px",
        margin: "auto",
        backgroundColor: "#fff",
        border: "1px solid #000",
      
      }}
    >
      {/* Current Balance */}
      <Card.Body>
        <Card.Title style={{ color: "#000" }}>Current Balance</Card.Title>
        <Card.Text className="fs-2 fw-bold" style={{ color: "#000" }}>
          ₹ {1000}
        </Card.Text>
      </Card.Body>

      <hr style={{ borderColor: "#000" }} />

      {/* Recharge Options */}
      <h5 className="fw-semibold mb-1" style={{ color: "#000" }}>
        Recharge Options
      </h5>
      <div className="d-grid gap-2 mb-1">
        {rechargePlans.map((plan) => (
          <Button
            key={plan}
            className="btn-sm w-100"
            style={{
              backgroundColor: selectedPlan === plan ? "#000" : "#fff",
              color: selectedPlan === plan ? "#fff" : "#000",
              border: "1px solid #000",
            }}
            onClick={() => setSelectedPlan(plan)}
            onMouseEnter={(e) => {
              if (selectedPlan !== plan) {
                e.currentTarget.style.backgroundColor = "#333";
                e.currentTarget.style.color = "#fff";
              }
            }}
            onMouseLeave={(e) => {
              if (selectedPlan !== plan) {
                e.currentTarget.style.backgroundColor = "#fff";
                e.currentTarget.style.color = "#000";
              }
            }}
          >
            ₹{plan}
          </Button>
        ))}
      </div>

      <p className="small mb-3" style={{ color: "#666" }}>
        💡 Amounts shown in INR
      </p>

      {/* Checkout Button */}
      <div className="d-grid">
        <Button
          className="btn-sm"
          style={{
            backgroundColor: selectedPlan ? "#000" : "#666",
            color: "#fff",
            border: "1px solid #000",
          }}
          disabled={!selectedPlan}
          onClick={handleCheckout}
        >
          Checkout
        </Button>
      </div>
    </Card>
  );
};

export default RechargeCard;

