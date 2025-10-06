import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import Razorpay from "razorpay";
import crypto from "crypto";//provides hashing,encryption,dig sn


//App config
const app = express();
const port = process.env.PORT || 5000;

//MIDDLEWARE
app.use(express.json());
app.use(cors());  //can access backend from any ip

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,// get from Razorpay DB
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

//API Endpoints
app.get('/', (req,res)=>{
    res.send("API is running...");  
})

// Create Order API
app.post("/api/wallet/recharge/initiate", async (req, res) => {
  try {
    const { userId, amount } = req.body;

    // Amount must be in paise (50000 = ₹500)
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `txn_${Date.now()}`,
      payment_capture: 1,
    };

    const order = await razorpay.orders.create(options);

    res.json({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      userId,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error creating order");
  }
});


// Verify Payment API
app.post("/api/wallet/recharge/verify", (req, res) => {
  const { order_id, payment_id, signature, userId } = req.body;

  const sign = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(order_id + "|" + payment_id)
    .digest("hex");

  if (sign === signature) {
    // ✅ Payment Success → Update Wallet
    // Example: update DB wallet balance
    // await User.updateOne({ _id: userId }, { $inc: { wallet: amount } });

    res.json({ status: "SUCCESS" });
  } else {
    res.status(400).json({ status: "FAILURE" });
  }
});


app.listen(port, ()=>console.log(`Server is listening on port ${port}`));