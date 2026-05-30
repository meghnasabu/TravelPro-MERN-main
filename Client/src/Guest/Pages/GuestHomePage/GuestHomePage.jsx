import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./GuestHomePage.module.css";

const GuestHomePage = () => {

  const [packages,setPackages] = useState([]);
  const [spots,setSpots] = useState([]);

  useEffect(()=>{

    getPackages();
    getSpots();

  },[]);

  const getPackages = async () =>{

    try{

      const res = await axios.get("http://localhost:5000/package");
      setPackages(res.data.data || []);

    }catch(err){
      console.log(err);
    }

  };

  const getSpots = async () =>{

    try{

      const res = await axios.get("http://localhost:5000/hiddenspot");
      setSpots(res.data.data || []);

    }catch(err){
      console.log(err);
    }

  };

  return (

    <div className={styles.page}>

      {/* HERO */}

      <div className={styles.hero}>

        <h1>Explore The World 🌍</h1>

        <p>
          Discover amazing travel packages and hidden destinations.
        </p>

      </div>


      {/* MOTIVATION */}

      <div className={styles.motivation}>

        <h2>Why Travel With Us</h2>

        <div className={styles.motivationGrid}>

          <div className={styles.motivationCard}>
            <h3>🌄 Hidden Gems</h3>
            <p>Explore secret destinations loved by travelers.</p>
          </div>

          <div className={styles.motivationCard}>
            <h3>✈️ Adventure</h3>
            <p>Travel opens your mind and fills life with stories.</p>
          </div>

          <div className={styles.motivationCard}>
            <h3>🌍 Memories</h3>
            <p>Collect moments not things.</p>
          </div>

        </div>

      </div>


      {/* PACKAGES */}

      

    </div>

  );
};

export default GuestHomePage;