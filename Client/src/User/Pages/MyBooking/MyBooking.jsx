import axios from "axios";
import React, { useEffect, useState } from "react";
import styles from "./MyBooking.module.css";
import { useNavigate } from "react-router";

const MyBooking = () => {

  const [bookings, setBookings] = useState([]);
  const uid = sessionStorage.getItem("uid");
const navigate = useNavigate()
  useEffect(() => {

    if (!uid) return;

    axios
      .get(`http://localhost:5000/myBooking/${uid}`)
      .then((res) => {
        console.log(res);
        
        setBookings(res.data.data);
      })
      .catch((err) => console.log(err));

  }, [uid]);

  const cancelBooking = async (id) => {

    try {

      await axios.put(
        `http://localhost:5000/booking/cancel/${id}`
      );

      alert("Booking Cancelled");

      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === id
            ? { ...b, bookingStatus: 3 }
            : b
        )
      );

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <div className={styles.page}>

      <div className={styles.container}>

        <h2 className={styles.title}>My Bookings</h2>
        <p className={styles.subtitle}>
          View and manage your travel reservations
        </p>

        <div className={styles.grid}>

          {bookings.length === 0 ? (
            <div className={styles.empty}>
              No bookings found
            </div>
          ) : (

            bookings.map((item) => (

              <div className={styles.card} key={item.bookingId}>

                <div className={styles.imageWrapper}>
                  <img
                    src={`http://localhost:5000/${item.packagePhoto}`}
                    alt="package"
                  />
                </div>

                <div className={styles.content}>

                  <h3 className={styles.packageName}>
                    {item.packageName}
                  </h3>

                  <div className={styles.details}>

                    <p>📅 Travel Date: {item.bookingToDate}</p>

                    <p>👥 People: {item.bookingCount}</p>

                    <p>⏳ Duration: {item.packageDuration}</p>

                    <p>💰 Price / Head: ₹{item.packagePricePerHead}</p>

                  </div>

                  <div className={styles.footer}>

                    <p className={styles.total}>
                      ₹{item.bookingTotalPrice}
                    </p>

                    <span
                      className={styles.status}
                      style={{
                        background:
                          item.bookingStatus === 0
                            ? "#ffeeba"
                            : item.bookingStatus === 1
                              ? "#cce5ff"
                              : "#d4edda",
                        color:
                          item.bookingStatus === 0
                            ? "#856404"
                            : item.bookingStatus === 1
                              ? "#004085"
                              : "#155724",
                      }}
                    >
                      {item.bookingStatus === 0 && "Pending"}
                      {item.bookingStatus === 1 && "Waiting for Payment"}
                      {item.bookingStatus === 2 && "Payment Completed"}
                      {item.bookingStatus === 3 && "Cancelled"}
                    </span>
                  </div>
                  {item.bookingStatus === 2 && (
                    <div className={styles.actionBtns}>

                      <button
                        className={styles.reviewBtn}
                        onClick={() =>
                          navigate(`/user/packagereview/${item.packageId}`)
                        }
                      >
                        Add Review
                      </button>

                      <button
                        className={styles.cancelBtn}
                        onClick={() => cancelBooking(item.bookingId)}
                      >
                        Cancel Booking
                      </button>

                    </div>
                  )}
                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
};

export default MyBooking;