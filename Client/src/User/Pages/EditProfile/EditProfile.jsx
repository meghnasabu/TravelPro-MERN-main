import React, { useEffect, useState } from "react";
import styles from "./EditProfile.module.css";
import axios from "axios";
import { Link } from "react-router-dom";

const EditProfile = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    if (!uid) return;

    axios
      .get(`http://localhost:5000/userById/${uid}`)
      .then((res) => {
        const u = res.data.data;
        setFullName(u.userName || "");
        setEmail(u.userEmail || "");
        setContact(u.userContact || "");
      })
      .catch((err) => console.log(err));
  }, [uid]);

  const handleSave = () => {
    if (!fullName || !email || !contact) {
      alert("Please fill all fields");
      return;
    }

    axios
      .put(`http://localhost:5000/editProfile/${uid}`, {
        userName: fullName,
        userEmail: email,
        userContact: contact,
      })
      .then(() => alert("Profile updated successfully"))
      .catch(() => alert("Update failed"));
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <div className={styles.badge}>Horizons Account</div>

        <h2 className={styles.title}>Edit Profile</h2>
        <p className={styles.subtitle}>
          Update your personal information and keep your travel profile current
        </p>

        <div className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Contact Number</label>
            <input
              type="text"
              placeholder="Enter your contact number"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className={styles.actions}>
            <button className={styles.saveBtn} onClick={handleSave}>
              <span>Save Changes</span>
              <span className={styles.arrow}>→</span>
            </button>

            <Link to="/User/MyProfile" className={styles.cancelBtn}>
              Back to Profile
            </Link>
          </div>
        </div>

        <div className={styles.footerText}>
          © 2026 Horizons Travel Collective
        </div>
      </div>
    </div>
  );
};

export default EditProfile;