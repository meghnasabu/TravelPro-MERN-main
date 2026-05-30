import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Package.module.css";

const Package = () => {
  const [packageDetails, setPackageDetails] = useState([]);
  const [search, setSearch] = useState("");

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    if (!uid) return;

    axios
      .get("http://localhost:5000/package")
      .then((res) => {
        setPackageDetails(res.data.data || []);
      })
      .catch((err) => console.log(err));
  }, [uid]);

  const filteredPackages = useMemo(() => {
    return packageDetails.filter((item) => {
      const query = search.toLowerCase();

      const name = item.packageName?.toLowerCase() || "";
      const details = item.packageDetails?.toLowerCase() || "";
      const duration = item.packageDuration?.toLowerCase() || "";
      const price = String(item.packagePricePerHead || "").toLowerCase();

      return (
        name.includes(query) ||
        details.includes(query) ||
        duration.includes(query) ||
        price.includes(query)
      );
    });
  }, [packageDetails, search]);

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <div className={styles.badge}>Horizons Collection</div>
          <h1 className={styles.title}>Explore Our Travel Packages</h1>
          <p className={styles.subtitle}>
            Discover curated journeys, elegant stays, and memorable escapes
            crafted for every kind of traveler.
          </p>

          <div className={styles.searchBox}>
            <input
              type="text"
              placeholder="Search by package name, duration, price or details..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
          </div>
        </div>

        <div className={styles.topBar}>
          <p className={styles.resultText}>
            Showing <span>{filteredPackages.length}</span> package
            {filteredPackages.length !== 1 ? "s" : ""}
          </p>
        </div>

        <div className={styles.grid}>
          {filteredPackages.length > 0 ? (
            filteredPackages.map((item, index) => (
              <div className={styles.card} key={item.packageId || index}>
                <div className={styles.imageWrapper}>
                  <img
                    src={`http://localhost:5000/${item.packagePhoto}`}
                    alt={item.packageName}
                    className={styles.image}
                  />
                  <div className={styles.imageOverlay}></div>

                  <div className={styles.priceTag}>
                    ₹{item.packagePricePerHead} / head
                  </div>
                </div>

                <div className={styles.content}>
                  <div className={styles.cardTop}>
                    <span className={styles.duration}>
                      ⏳ {item.packageDuration}
                    </span>
                  </div>

                  <h3 className={styles.packageName}>{item.packageName}</h3>

                  <p className={styles.details}>
                    {item.packageDetails || "No details available"}
                  </p>

                  <div className={styles.buttonGroup}>
                    <Link
                      to={`/user/viewmore/${item.packageId}`}
                      className={styles.viewBtn}
                    >
                      <span>View More</span>
                      <span className={styles.arrow}>→</span>
                    </Link>

                    <Link
                      to={`/user/Addbook/${item.packageId}`}
                      className={styles.bookBtn}
                    >
                      <span>Book Now</span>
                      <span className={styles.arrow}>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className={styles.emptyState}>
              <h3>No packages found</h3>
              <p>Try searching with another keyword.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Package;