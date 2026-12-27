export default function handler(req, res) {
  res.status(200).json({
    razorpayKey: process.env.RAZORPAY_KEY_ID || ""
  });
}
