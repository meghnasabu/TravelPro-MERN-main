import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./MyProfile.module.css";

const MyProfile = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    handleProfile();
  }, []);

  const handleProfile = () => {
    const uid = sessionStorage.getItem("uid");
    if (!uid) return;

    axios
      .get(`http://localhost:5000/userById/${uid}`)
      .then((res) => {
        setProfile(res.data.data);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className={styles.page}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        {profile && (
          <div className={styles.card}>
            <div className={styles.leftPanel}>
              <div className={styles.badge}>Horizons Member</div>

              <div className={styles.imageWrapper}>
                {profile.userPhoto ? (
                  <img
                    src={`http://localhost:5000/${profile.userPhoto}`}
                    alt={profile.userName}
                    className={styles.profileImage}
                  />
                ) : (
                  <div className={styles.avatarFallback}>
                    {profile.userName?.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <h2 className={styles.name}>{profile.userName}</h2>
              <p className={styles.memberText}>
                Welcome to your personal travel profile dashboard
              </p>
            </div>

            <div className={styles.rightPanel}>
              <div className={styles.topHeader}>
                <h1 className={styles.title}>My Profile</h1>
                <p className={styles.subtitle}>
                  View your account details and manage your personal information
                </p>
              </div>

              <div className={styles.detailsGrid}>
                <div className={styles.infoCard}>
                  <span className={styles.label}>Full Name</span>
                  <p className={styles.value}>{profile.userName || "Not Available"}</p>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>Email Address</span>
                  <p className={styles.value}>{profile.userEmail || "Not Available"}</p>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>Contact Number</span>
                  <p className={styles.value}>{profile.userContact || "Not Available"}</p>
                </div>

                <div className={styles.infoCard}>
                  <span className={styles.label}>Address</span>
                  <p className={styles.value}>{profile.userAddress || "Not Available"}</p>
                </div>
              </div>

              <div className={styles.actions}>
                <Link to="/User/EditProfile" className={styles.editBtn}>
                  <span>Edit Profile</span>
                  <span className={styles.arrow}>→</span>
                </Link>

                <Link to="/User/ChangePassword" className={styles.passwordBtn}>
                  <span>Change Password</span>
                  <span className={styles.arrow}>→</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;