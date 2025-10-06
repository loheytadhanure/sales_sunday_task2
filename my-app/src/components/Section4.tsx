import React from "react";

const plans = [
  { 
    name: "Basic", 
    price: "$0",
    priceInPaise: 0, // Free plan
    description: "For personal use and exploration of AI technology",
    features: [
      "10 requests per day",
      "Free tier features access",
      "Limited AI access"
    ],
    buttonText: "Get started",
    isPopular: false,
    buttonStyle: "outline"
  },
  { 
    name: "Premium", 
    price: "$9.99",
    priceInPaise: 82500, // $9.99 in paise (approx ₹825)
    description: "Perfect for professionals and small businesses in need of advanced AI capabilities",
    features: [
      "Unlimited AI generation",
      "Full new features access",
      "Priority support"
    ],
    buttonText: "Get started",
    isPopular: true,
    buttonStyle: "primary"
  },
  { 
    name: "Enterprise", 
    price: "Custom",
    priceInPaise: null, // Custom pricing
    description: "Perfect for large businesses or organizations that require flexible infrastructure",
    features: [
      "Custom deployment",
      "Comprehensive usage data",
      "Training specialized models"
    ],
    buttonText: "Contact sales",
    isPopular: false,
    buttonStyle: "outline"
  },
];

const Section4: React.FC = () => {
  const [hovered, setHovered] = React.useState<string | null>(null);

  const handlePlanClick = (plan: typeof plans[0]) => {
    if (plan.name === "Enterprise") {
      // For enterprise, redirect to contact page or show contact form
      alert("Please contact our sales team for enterprise pricing.");
      return;
    }

    if (plan.priceInPaise === 0) {
      // For free plan, redirect to signup or activate free plan
      alert("Free plan activated! You can now start using our basic features.");
      return;
    }

    // Initialize Razorpay payment
    const options = {
      key: "rzp_test_dA5A9QEY4PNQh5", // Replace with your actual Razorpay key
      amount: plan.priceInPaise, // Amount in paise
      currency: "INR",
      name: "Loheyta's Company",
      description: `${plan.name} Plan Subscription`,
      image: "/your-logo.png", // Your company logo
      handler: function (response: any) {
        // Payment success callback
        console.log("Payment successful:", response);
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        
        // Here you would typically:
        // 1. Send payment details to your backend
        // 2. Verify payment signature
        // 3. Activate the user's subscription
        // 4. Redirect to dashboard or success page
      },
      prefill: {
        name: "Customer Name", // You can get this from user state
        email: "customer@example.com", // You can get this from user state
        contact: "9999999999" // You can get this from user state
      },
      notes: {
        plan: plan.name,
        address: "Customer Address"
      },
      theme: {
        color: "#007bff"
      },
      modal: {
        ondismiss: function() {
          console.log("Payment modal closed");
        }
      }
    };

    // Check if Razorpay is loaded
    if (typeof (window as any).Razorpay !== 'undefined') {
      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } else {
      // Fallback if Razorpay script is not loaded
      console.error("Razorpay SDK not loaded");
      alert("Payment system is currently unavailable. Please try again later.");
    }
  };

  // Load Razorpay script dynamically
  React.useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div style={{
      padding: "60px 20px",
      backgroundColor: "#f8f9fa",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{
            fontSize: "2rem",
            fontWeight: "600",
            color: "#2c3e50",
            marginBottom: "12px",
            letterSpacing: "-0.01em"
          }}>
            Choose your plan
          </h2>
          <p style={{
            fontSize: "1rem",
            color: "#6c757d",
            fontWeight: "400",
            margin: "0"
          }}>
            Unlock endless possibilities
          </p>
        </div>

        {/* Plans Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
          alignItems: "stretch"
        }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: "white",
                border: plan.isPopular 
                  ? "2px solid #007bff" 
                  : "1px solid #e9ecef",
                borderRadius: "12px",
                padding: "32px",
                position: "relative",
                transition: "all 0.3s ease",
                transform: hovered === plan.name ? "translateY(-4px)" : "translateY(0)",
                boxShadow: hovered === plan.name 
                  ? "0 8px 25px rgba(0, 0, 0, 0.1)" 
                  : "0 2px 10px rgba(0, 0, 0, 0.05)",
                cursor: "pointer",
                minHeight: "420px",
                display: "flex",
                flexDirection: "column"
              }}
              onMouseEnter={() => setHovered(plan.name)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div style={{
                  position: "absolute",
                  top: "-12px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "#007bff",
                  color: "white",
                  padding: "6px 20px",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  fontWeight: "500"
                }}>
                  Popular
                </div>
              )}

              {/* Plan Header */}
              <div style={{ marginBottom: "24px" }}>
                <h3 style={{
                  fontSize: "1.25rem",
                  fontWeight: "600",
                  color: "#2c3e50",
                  marginBottom: "8px"
                }}>
                  {plan.name}
                </h3>
                <p style={{
                  fontSize: "0.875rem",
                  color: "#6c757d",
                  lineHeight: "1.5",
                  marginBottom: "16px"
                }}>
                  {plan.description}
                </p>
                <div style={{
                  fontSize: "2.5rem",
                  fontWeight: "700",
                  color: "#2c3e50",
                  marginBottom: "4px"
                }}>
                  {plan.price}
                </div>
              </div>

              {/* Features */}
              <div style={{ flexGrow: 1, marginBottom: "32px" }}>
                {plan.features.map((feature, index) => (
                  <div key={index} style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "12px"
                  }}>
                    <div style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      background: "#28a745",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginRight: "12px",
                      flexShrink: 0
                    }}>
                      <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                        <path 
                          d="M10 3L4.5 8.5L2 6" 
                          stroke="white" 
                          strokeWidth="1.5" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <span style={{
                      fontSize: "0.875rem",
                      color: "#495057",
                      lineHeight: "1.4"
                    }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                onClick={() => handlePlanClick(plan)}
                style={{
                  width: "100%",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  border: plan.buttonStyle === "primary" ? "none" : "1px solid #dee2e6",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  background: plan.buttonStyle === "primary" ? "#007bff" : "white",
                  color: plan.buttonStyle === "primary" ? "white" : "#495057"
                }}
                onMouseOver={(e) => {
                  if (plan.buttonStyle === "primary") {
                    e.currentTarget.style.background = "#0056b3";
                  } else {
                    e.currentTarget.style.background = "#f8f9fa";
                    e.currentTarget.style.borderColor = "#adb5bd";
                  }
                }}
                onMouseOut={(e) => {
                  if (plan.buttonStyle === "primary") {
                    e.currentTarget.style.background = "#007bff";
                  } else {
                    e.currentTarget.style.background = "white";
                    e.currentTarget.style.borderColor = "#dee2e6";
                  }
                }}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Section4;
