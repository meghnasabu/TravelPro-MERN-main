import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./UserHiddenSpot.module.css";

const UserHiddenSpot = () => {
  const [spots, setSpots] = useState([]);
  const [radius, setRadius] = useState("2");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAllSpots();
  }, []);

  const loadAllSpots = () => {
    setLoading(true);

    axios
      .get("http://localhost:5000/userHiddenSpots")
      .then((res) => {
        setSpots(res.data.data || []);
      })
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  };

  const getLocationAndSearch = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          const res = await axios.get(
            `http://localhost:5000/hiddenSpotRadius?lat=${lat}&lng=${lng}&radius=${radius}`
          );

          setSpots(res.data.data || []);
        } catch (err) {
          console.log(err);
          alert("Failed to fetch nearby spots");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setLoading(false);
        alert("Location access denied");
      }
    );
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <div className={styles.badge}>Horizons Secret Escapes</div>
          <h1 className={styles.title}>Hidden Travel Spots</h1>
          <p className={styles.subtitle}>
            Discover lesser-known places shared by travelers and explore nearby
            secret destinations around you.
          </p>

          <div className={styles.filterBar}>
            <div className={styles.selectGroup}>
              <label>Search Radius</label>
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className={styles.select}
              >
                <option value="2">2 KM</option>
                <option value="5">5 KM</option>
                <option value="10">10 KM</option>
                <option value="15">15 KM</option>
              </select>
            </div>

            <div className={styles.actionGroup}>
              <button
                className={styles.primaryBtn}
                onClick={getLocationAndSearch}
              >
                <span>Find Nearby Spots</span>
                <span className={styles.arrow}>→</span>
              </button>

              <button
                className={styles.secondaryBtn}
                onClick={loadAllSpots}
              >
                Show All
              </button>
            </div>
          </div>
        </div>

        {loading ? (
          <div className={styles.emptyState}>
            <h3>Loading spots...</h3>
            <p>Please wait while we fetch travel spots for you.</p>
          </div>
        ) : spots.length === 0 ? (
          <div className={styles.emptyState}>
            <h3>No hidden spots found</h3>
            <p>Try another radius or check again later.</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {spots.map((item) => (
              <div className={styles.card} key={item._id}>
                <div className={styles.cardInner}>
                  <div className={styles.topRow}>
                    <span className={styles.spotBadge}>Hidden Spot</span>
                  </div>

                  <h2 className={styles.spotTitle}>
                    {item.hiddenspotTitle}
                  </h2>

                  <p className={styles.spotDesc}>
                    {item.hiddenspotDescription}
                  </p>

                  <div className={styles.infoBlock}>
                    <span className={styles.infoLabel}>Address</span>
                    <p className={styles.infoText}>
                      📍 {item.hiddenspotAddress}
                    </p>
                  </div>

                  <div className={styles.infoGrid}>
                    <div className={styles.infoMini}>
                      <span className={styles.infoLabel}>Latitude</span>
                      <p className={styles.infoText}>
                        {item.hiddenspotLatitude || "N/A"}
                      </p>
                    </div>

                    <div className={styles.infoMini}>
                      <span className={styles.infoLabel}>Longitude</span>
                      <p className={styles.infoText}>
                        {item.hiddenspotLongitude || "N/A"}
                      </p>
                    </div>
                  </div>

                  <a
                    href={item.hiddenspotLink}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.mapBtn}
                  >
                    <span>View on Map</span>
                    <span className={styles.arrow}>→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserHiddenSpot;