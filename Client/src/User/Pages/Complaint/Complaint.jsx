import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./Complaint.module.css";

const Complaint = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);

  const uid = sessionStorage.getItem("uid");

  const getComplaints = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/complaint/user/${uid}`);
      setComplaints(res.data.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uid) {
      getComplaints();
    }
  }, [uid]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Please fill all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/complaint", {
        complaintTitle: title,
        complaintContent: content,
        userId: uid,
      });

      alert("Complaint Submitted");
      setTitle("");
      setContent("");
      getComplaints();
    } catch (err) {
      console.log(err);
      alert("Failed to submit complaint");
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.wrapper}>
        <div className={styles.hero}>
          <div className={styles.badge}>Horizons Support Desk</div>
          <h1 className={styles.title}>Complaints & Support</h1>
          <p className={styles.subtitle}>
            Submit your concerns, track complaint status, and view admin replies
            in one place.
          </p>
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.cardTitle}>Submit Complaint</h2>
              <p className={styles.cardText}>
                Let us know what went wrong and our team will review it as soon
                as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Complaint Title</label>
                <input
                  type="text"
                  placeholder="Enter complaint title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className={styles.inputGroup}>
                <label>Complaint Content</label>
                <textarea
                  placeholder="Describe your issue in detail"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                  rows="6"
                />
              </div>

              <button type="submit" className={styles.submitBtn}>
                <span>Submit Complaint</span>
                <span className={styles.arrow}>→</span>
              </button>
            </form>
          </div>

          <div className={styles.listCard}>
            <div className={styles.formHeader}>
              <h2 className={styles.cardTitle}>My Complaints</h2>
              <p className={styles.cardText}>
                Review all complaints you have submitted along with status and
                admin response.
              </p>
            </div>

            {loading ? (
              <div className={styles.emptyState}>
                <h3>Loading complaints...</h3>
                <p>Please wait while your complaints are fetched.</p>
              </div>
            ) : complaints.length === 0 ? (
              <div className={styles.emptyState}>
                <h3>No complaints yet</h3>
                <p>Your submitted complaints will appear here.</p>
              </div>
            ) : (
              <div className={styles.complaintList}>
                {complaints.map((item) => (
                  <div key={item._id} className={styles.complaintCard}>
                    <div className={styles.complaintTop}>
                      <div>
                        <h3 className={styles.complaintTitle}>
                          {item.complaintTitle}
                        </h3>
                        <p className={styles.complaintContent}>
                          {item.complaintContent}
                        </p>
                      </div>

                      <span
                        className={`${styles.statusBadge} ${
                          item.complaintStatus?.toLowerCase() === "pending"
                            ? styles.pending
                            : styles.resolved
                        }`}
                      >
                        {item.complaintStatus}
                      </span>
                    </div>

                    {item.complaintReply && item.complaintReply !== "Pending" && (
                      <div className={styles.replyBox}>
                        <span className={styles.replyLabel}>Admin Reply</span>
                        <p className={styles.replyText}>{item.complaintReply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complaint;