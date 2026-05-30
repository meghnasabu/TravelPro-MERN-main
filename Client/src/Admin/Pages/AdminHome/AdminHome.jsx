import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./AdminHome.module.css";

const AdminHome = () => {

  const [users, setUsers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [spots, setSpots] = useState([]);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {

    getUsers();
    getPackages();
    getSpots();
    getBookings();

  }, []);

  const getUsers = async () => {
  try {
    const res = await axios.get("http://localhost:5000/user");
    setUsers(res.data.data || []);
  } catch (err) {
    console.log(err);
  }
};

const getPackages = async () => {
  try {
    const res = await axios.get("http://localhost:5000/package");
    setPackages(res.data.data || []);
  } catch (err) {
    console.log(err);
  }
};

const getSpots = async () => {
  try {
    const res = await axios.get("http://localhost:5000/hiddenSpot");
    setSpots(res.data.data || []);
  } catch (err) {
    console.log(err);
  }
};

const getBookings = async () => {
  try {
    const res = await axios.get("http://localhost:5000/booking");
    setBookings(res.data.data || []);
  } catch (err) {
    console.log(err);
  }
};
  return (

    <div className={styles.page}>

      <h1 className={styles.title}>Admin Dashboard</h1>

      {/* STAT CARDS */}

      <div className={styles.stats}>

        <div className={styles.card}>
          <h2>{users.length}</h2>
          <p>Total Users</p>
        </div>

        <div className={styles.card}>
          <h2>{packages.length}</h2>
          <p>Total Packages</p>
        </div>

        <div className={styles.card}>
          <h2>{spots.length}</h2>
          <p>Hidden Spots</p>
        </div>

        <div className={styles.card}>
          <h2>{bookings.length}</h2>
          <p>Total Bookings</p>
        </div>

      </div>

      {/* RECENT BOOKINGS */}

      <div className={styles.section}>

        <h2>Recent Bookings</h2>

        <table className={styles.table}>

          <thead>
            <tr>
              <th>User</th>
              <th>Package</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {bookings.slice(0,5).map((item) => (

              <tr key={item._id}>

                <td>{item.userName}</td>

                <td>{item.packageName}</td>

                <td>{item.bookingDate}</td>

                <td>{item.bookingStatus}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
};

export default AdminHome;