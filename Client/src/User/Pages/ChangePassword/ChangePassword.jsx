import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./ChangePassword.module.css";
import axios from "axios";

const ChangePassword = () => {
  const uid = sessionStorage.getItem("uid");

  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confPwd, setConfPwd] = useState("");

  const handleChange = () => {
    if (!oldPwd || !newPwd || !confPwd) {
      return alert("Please fill all fields");
    }

    if (newPwd !== confPwd) {
      return alert("New passwords do not match");
    }

    axios
      .put(`http://localhost:5000/userPassword/${uid}`, {
        oldPassword: oldPwd,
        newPassword: newPwd,
      })
      .then((res) => {
        alert(res.data.message);
        setOldPwd("");
        setNewPwd("");
        setConfPwd("");
      })
      .catch(() => alert("Update failed"));
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.card}>
        <div className={styles.badge}>Horizons Security</div>

        <h2 className={styles.title}>Change Password</h2>
        <p className={styles.subtitle}>
          Update your account password to keep your travel profile secure
        </p>

        <div className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Current Password</label>
            <input
              type="password"
              placeholder="Enter your current password"
              value={oldPwd}
              onChange={(e) => setOldPwd(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter your new password"
              value={newPwd}
              onChange={(e) => setNewPwd(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your new password"
              value={confPwd}
              onChange={(e) => setConfPwd(e.target.value)}
            />
          </div>

          <div className={styles.actions}>
            <button className={styles.submitBtn} onClick={handleChange}>
              <span>Update Password</span>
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

export default ChangePassword;