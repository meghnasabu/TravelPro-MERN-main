import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import styles from "./ViewMore.module.css";

const ViewMore = () => {
  const { id } = useParams();
  const [packageDetails, setPackageDetails] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/packageLocationByPackageForUser/${id}`)
      .then((res) => {
        setPackageDetails(res.data.data || []);
      })
      .catch((err) => console.log(err));
  }, [id]);

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <div className={styles.badge}>Horizons Destination Guide</div>
          <h1 className={styles.title}>Package Locations</h1>
          <p className={styles.subtitle}>
            Explore the destinations, activities, galleries, and stay details
            included in your selected travel package.
          </p>

          <div className={styles.topActions}>
            <Link to="/user/package" className={styles.backBtn}>
              <span>←</span>
              <span>Back to Packages</span>
            </Link>
          </div>
        </div>

        <div className={styles.locationGrid}>
          {packageDetails.length === 0 ? (
            <div className={styles.emptyState}>
              <h3>No locations found</h3>
              <p>This package does not have locations yet.</p>
            </div>
          ) : (
            packageDetails.map((item) => (
              <div className={styles.locationCard} key={item.packageLocationId}>
                <div className={styles.imageSection}>
                  <img
                    src={`http://localhost:5000/${item.packageLocationPhoto}`}
                    alt={item.locationName}
                    className={styles.locationImage}
                  />
                  <div className={styles.imageOverlay}></div>

                  <div className={styles.locationBadge}>
                    {item.cityName}, {item.countryName}
                  </div>
                </div>

                <div className={styles.locationContent}>
                  <h2 className={styles.locationName}>{item.locationName}</h2>

                  <p className={styles.locationPlace}>
                    {item.cityName}, {item.countryName}
                  </p>

                  <p className={styles.locationDesc}>
                    {item.packageLocationDetails}
                  </p>

                  {item.accomadationAddress && (
                    <div className={styles.infoBlock}>
                      <h4 className={styles.sectionTitle}>Accommodation</h4>
                      <p className={styles.infoText}>{item.accomadationAddress}</p>
                    </div>
                  )}

                  {item.activities && item.activities.length > 0 && (
                    <div className={styles.infoBlock}>
                      <h4 className={styles.sectionTitle}>Activities</h4>

                      <div className={styles.activitiesGrid}>
                        {item.activities.map((act) => (
                          <div className={styles.activityCard} key={act._id}>
                            <img
                              src={`http://localhost:5000/${act.activityPhoto}`}
                              alt={act.activityName}
                              className={styles.activityImage}
                            />
                            <div className={styles.activityContent}>
                              <h5 className={styles.activityName}>
                                {act.activityName}
                              </h5>
                              <p className={styles.activityDetails}>
                                {act.activityDetails}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {item.gallery?.length > 0 && (
                    <div className={styles.infoBlock}>
                      <h4 className={styles.sectionTitle}>Gallery</h4>

                      <div className={styles.galleryGrid}>
                        {item.gallery.map((g) => (
                          <img
                            key={g._id}
                            src={`http://localhost:5000/${g.galleryFile}`}
                            alt="gallery"
                            className={styles.galleryImage}
                          />
                        ))}
                      </div>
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

export default ViewMore;