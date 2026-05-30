import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Review.module.css";
import { useParams } from "react-router";
const Review = () => {
  const { packageId } = useParams();
  const [reviews, setReviews] = useState([]);
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("");
  const [loading, setLoading] = useState(false);

  const uid = sessionStorage.getItem("uid");

  const getReviews = async () => {
    try {
      setLoading(true);

      let url = "";

      if (packageId) {
        url = `http://localhost:5000/review/package/${packageId}`;
      }



      if (!url) return;

      const res = await axios.get(url);
      setReviews(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReviews();
  }, [packageId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!description || !rating) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/review", {
        reviewDescription: description,
        reviewCount: rating,
        packageId: packageId,
        userId: uid,
      });
      setDescription("");
      setRating("");

      getReviews();
    } catch (err) {
      console.log(err);
      alert("Failed to add review");
    }
  };

  const averageRating =
    reviews.length > 0
      ? (
        reviews.reduce((sum, item) => sum + Number(item.reviewCount || 0), 0) /
        reviews.length
      ).toFixed(1)
      : "0.0";

  return (
    <div className={styles.reviewSection}>
      <div className={styles.header}>
        <div>
          <div className={styles.badge}>Horizons Guest Reviews</div>
          <h2 className={styles.title}>Traveler Reviews</h2>
          <p className={styles.subtitle}>
            Share your experience and read what other travelers have said.
          </p>
        </div>

        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>Average Rating</span>
          <h3 className={styles.summaryValue}>⭐ {averageRating}</h3>
          <p className={styles.summaryText}>
            Based on {reviews.length} review{reviews.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.formCard}>
          <h3 className={styles.cardTitle}>Add Your Review</h3>
          <p className={styles.cardText}>
            Tell others about your travel experience and rate it honestly.
          </p>

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.inputGroup}>
              <label>Your Review</label>
              <textarea
                placeholder="Write your review here..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="5"
              />
            </div>

            <div className={styles.inputGroup}>
              <label>Rating</label>
              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="">Select Rating</option>
                <option value="1">1 ⭐</option>
                <option value="2">2 ⭐</option>
                <option value="3">3 ⭐</option>
                <option value="4">4 ⭐</option>
                <option value="5">5 ⭐</option>
              </select>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <span>Add Review</span>
              <span className={styles.arrow}>→</span>
            </button>
          </form>
        </div>

        <div className={styles.listCard}>
          <h3 className={styles.cardTitle}>What Travelers Say</h3>
          <p className={styles.cardText}>
            Read authentic feedback from people who explored this place.
          </p>

          {loading ? (
            <div className={styles.emptyState}>
              <h4>Loading reviews...</h4>
              <p>Please wait while reviews are being fetched.</p>
            </div>
          ) : reviews?.length === 0 ? (
            <div className={styles.emptyState}>
              <h4>No reviews yet</h4>
              <p>Be the first one to share your experience.</p>
            </div>
          ) : (
            <div className={styles.reviewList}>
              {reviews.map((item) => (
                <div className={styles.reviewItem} key={item._id}>
                  <div className={styles.reviewTop}>
                    <div className={styles.userInfo}>
                      <div className={styles.avatar}>
                        {item.userId?.userName?.charAt(0)?.toUpperCase() || "U"}
                      </div>

                      <div>
                        <h4 className={styles.userName}>
                          {item.userId?.userName || "User"}
                        </h4>
                        <p className={styles.userMeta}>Verified traveler</p>
                      </div>
                    </div>

                    <div className={styles.ratingBadge}>
                      ⭐ {item.reviewCount}
                    </div>
                  </div>

                  <p className={styles.reviewText}>{item.reviewDescription}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Review;