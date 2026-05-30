import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./UserHome.module.css";
import { useNavigate } from "react-router-dom";

const UserHome = () => {

  const [packages, setPackages] = useState([]);
  const [spots, setSpots] = useState([]);

  const navigate = useNavigate();
  const userName = sessionStorage.getItem("userName");

  useEffect(() => {
    getPackages();
    getHiddenSpots();
  }, []);

  const getPackages = async () => {
    try {

      const res = await axios.get("http://localhost:5000/packages");
      setPackages(res.data.data || []);

    } catch (err) {
      console.log(err);
    }
  };

  const getHiddenSpots = async () => {
    try {

      const res = await axios.get("http://localhost:5000/hiddenspot");
      setSpots(res.data.data || []);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className={styles.page}>

      {/* Welcome */}
      <div className={styles.hero}>
        <h1>Welcome {userName || "Traveler"} 🌍</h1>
        <p>
          Discover amazing destinations, hidden gems, and unforgettable travel
          experiences with our platform.
        </p>
      </div>

      {/* Motivational Section */}
      <div className={styles.motivation}>
        <h2>✨ Travel Motivation</h2>

        <div className={styles.motivationGrid}>

          <div className={styles.motivationCard}>
            <h3>🌄 Explore Nature</h3>
            <p>Find peace in mountains, beaches, and forests.</p>
          </div>

          <div className={styles.motivationCard}>
            <h3>✈️ Adventure Awaits</h3>
            <p>Travel brings new experiences and unforgettable memories.</p>
          </div>

          <div className={styles.motivationCard}>
            <h3>🌍 Discover Cultures</h3>
            <p>Meet new people and explore different cultures.</p>
          </div>

        </div>
      </div>

     

    </div>
  );
};

export default UserHome;