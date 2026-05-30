import React, { useState } from "react";
import axios from "axios";
import styles from "./AddBooking.module.css";
import { useNavigate, useParams, Link } from "react-router-dom";

const AddBooking = () => {
  const { packageId } = useParams();
  const navigate = useNavigate();

  const [toDate, setToDate] = useState("");
  const [count, setCount] = useState("");

  const uid = sessionStorage.getItem("uid");

const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const data = {
      userId: uid,
      packageId: packageId,
      toDate: toDate,
      count: count,
    };

    const res = await axios.post(
      "http://localhost:5000/addBooking",
      data
    );

    const bookingId = res.data.bookingId;

    alert("Booking Successful");

    navigate(`/user/payment/${bookingId}`);

  } catch (err) {
    console.log(err);
    alert("Booking Failed");
  }
};

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.leftPanel}>
            <div className={styles.badge}>Horizons Reservation</div>

            <h1 className={styles.title}>Book Your Package</h1>

            <p className={styles.subtitle}>
              Complete your travel reservation by selecting your journey date
              and the number of travelers joining the experience.
            </p>

            <div className={styles.infoBox}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Booking Type</span>
                <p className={styles.infoValue}>Travel Package Reservation</p>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Package Reference</span>
                <p className={styles.infoValue}>{packageId}</p>
              </div>
            </div>

            <Link to="/user/package" className={styles.backBtn}>
              <span>←</span>
              <span>Back to Packages</span>
            </Link>
          </div>

          <div className={styles.rightPanel}>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formHeader}>
                <div className={styles.topBadge}>Secure Booking Form</div>
                <h2 className={styles.formTitle}>Reservation Details</h2>
                <p className={styles.formText}>
                  Fill in the required details below to confirm your package
                  booking.
                </p>
              </div>

              <div className={styles.inputGroup}>
                <label>Travel Date</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Number of People</label>
                <input
                  type="number"
                  min="1"
                  placeholder="Enter number of travelers"
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  required
                />
              </div>

              <button className={styles.bookingBtn} type="submit">
                <span>Book Now</span>
                <span className={styles.arrow}>→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBooking;