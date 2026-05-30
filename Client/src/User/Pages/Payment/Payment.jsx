import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./Payment.module.css";

const Payment = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  const [booking, setBooking] = useState(null);
  const [advance, setAdvance] = useState(0);
  const [loading, setLoading] = useState(true);

  const [paymentMethod, setPaymentMethod] = useState("upi");

  // UI-only states (NOT sent to backend)
  const [upiId, setUpiId] = useState("");
  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    getBooking();
  }, []);

  const getBooking = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/booking/${bookingId}`
      );

      const data = res.data.data;
      setBooking(data);
      setAdvance(data.bookingTotalPrice * 0.1);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // FRONTEND VALIDATION ONLY
  const validate = () => {
    if (paymentMethod === "upi") {
      if (!upiId || !upiId.includes("@")) return "Invalid UPI ID";
    }

    if (paymentMethod === "card") {
      if (cardData.number.length < 12) return "Invalid card number";
      if (!cardData.name) return "Card holder required";
      if (!cardData.expiry) return "Expiry required";
      if (cardData.cvv.length < 3) return "Invalid CVV";
    }

    return null;
  };

  const handlePayment = async () => {
    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    try {
      // simulate payment delay
      await new Promise((res) => setTimeout(res, 1200));

      // SAFE payload (NO sensitive data)
      await axios.put(
        `http://localhost:5000/booking/payment/${bookingId}`,
        {
          method: paymentMethod,
          amount: advance,
          status: "success",
        }
      );

      alert("Payment Successful");
      navigate("/user/mybooking");
    } catch (err) {
      console.error("Payment failed:", err);
    }
  };

  if (loading) return <p className={styles.loading}>Loading...</p>;
  if (!booking) return <p className={styles.loading}>No booking found</p>;

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.card}>
          
          {/* LEFT PANEL */}
          <div className={styles.leftPanel}>
            <div className={styles.badge}>Secure Payment</div>

            <h2 className={styles.price}>₹{booking.bookingTotalPrice}</h2>
            <p className={styles.subText}>Total Booking Amount</p>

            <div className={styles.advanceBox}>
              <span>Advance (10%)</span>
              <strong>₹{advance}</strong>
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className={styles.rightPanel}>
            <h1 className={styles.title}>Complete Payment</h1>

            {/* PAYMENT METHOD SWITCH */}
            <div className={styles.tabs}>
              <button
                className={paymentMethod === "upi" ? styles.activeTab : ""}
                onClick={() => setPaymentMethod("upi")}
              >
                UPI
              </button>

              <button
                className={paymentMethod === "card" ? styles.activeTab : ""}
                onClick={() => setPaymentMethod("card")}
              >
                Card
              </button>
            </div>

            {/* UPI SECTION */}
            {paymentMethod === "upi" && (
              <div className={styles.section}>
                <label className={styles.label}>UPI ID</label>
                <input
                  type="text"
                  placeholder="example@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className={styles.input}
                />

                <div className={styles.qrBox}>
                  <p>Scan QR (Demo)</p>
                </div>
              </div>
            )}

            {/* CARD SECTION */}
            {paymentMethod === "card" && (
              <div className={styles.section}>
                <input
                  className={styles.input}
                  placeholder="Card Number"
                  value={cardData.number}
                  onChange={(e) =>
                    setCardData({ ...cardData, number: e.target.value })
                  }
                />

                <input
                  className={styles.input}
                  placeholder="Card Holder Name"
                  value={cardData.name}
                  onChange={(e) =>
                    setCardData({ ...cardData, name: e.target.value })
                  }
                />

                <div className={styles.row}>
                  <input
                    className={styles.input}
                    placeholder="MM/YY"
                    value={cardData.expiry}
                    onChange={(e) =>
                      setCardData({ ...cardData, expiry: e.target.value })
                    }
                  />

                  <input
                    className={styles.input}
                    placeholder="CVV"
                    value={cardData.cvv}
                    onChange={(e) =>
                      setCardData({ ...cardData, cvv: e.target.value })
                    }
                  />
                </div>
              </div>
            )}

            <button onClick={handlePayment} className={styles.payBtn}>
              Pay ₹{advance}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;