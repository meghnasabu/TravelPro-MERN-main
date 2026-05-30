import React, { useState, useEffect, useRef } from "react";
import styles from "./UserNavbar.module.css";
import { Link, useLocation } from "react-router-dom";

const UserNavbar = ({ toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path;

  const isDropdownActive = (paths) => {
    return paths.includes(location.pathname);
  };

  const toggleDropdownMenu = (name) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.left}>
          <button
            className={styles.sidebarToggle}
            onClick={toggleSidebar}
            type="button"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <Link to="/user" className={styles.logo}>
            <div className={styles.logoMark}>U</div>
            <div className={styles.logoText}>
              <span className={styles.logoTitle}>User Dashboard</span>
              <span className={styles.logoSub}>Travel Collective</span>
            </div>
          </Link>
        </div>

        <div className={styles.right} ref={dropdownRef}>
          <Link
            to="/User/MyBooking"
            className={`${styles.link} ${
              isActive("/User/MyBooking") ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>📖</span>
            <span className={styles.label}>My Bookings</span>
          </Link>

          <Link
            to="/User/Package"
            className={`${styles.link} ${
              isActive("/User/Package") ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>🎒</span>
            <span className={styles.label}>Packages</span>
          </Link>

          <div className={styles.dropdown}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${
                isDropdownActive([
                  "/User/MyProfile",
                  "/User/EditProfile",
                  "/User/ChangePassword",
                ])
                  ? styles.active
                  : ""
              }`}
              onClick={() => toggleDropdownMenu("account")}
            >
              <span className={styles.icon}>👤</span>
              <span className={styles.label}>Account</span>
              <span
                className={`${styles.arrow} ${
                  openDropdown === "account" ? styles.arrowOpen : ""
                }`}
              >
                ▾
              </span>
            </button>

            {openDropdown === "account" && (
              <div className={styles.dropdownMenu}>
                <Link
                  to="/User/MyProfile"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/MyProfile") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>👤</span>
                  <span>My Profile</span>
                </Link>

                <Link
                  to="/User/EditProfile"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/EditProfile") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>✏️</span>
                  <span>Edit Profile</span>
                </Link>

                <Link
                  to="/User/ChangePassword"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/ChangePassword") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>🔒</span>
                  <span>Change Password</span>
                </Link>
              </div>
            )}
          </div>

          <div className={styles.dropdown}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${
                isDropdownActive([
                  "/User/UserHiddenSpot",
                  "/User/HiddenSpot",
                ])
                  ? styles.active
                  : ""
              }`}
              onClick={() => toggleDropdownMenu("spots")}
            >
              <span className={styles.icon}>🖼️</span>
              <span className={styles.label}>Hidden Spots</span>
              <span
                className={`${styles.arrow} ${
                  openDropdown === "spots" ? styles.arrowOpen : ""
                }`}
              >
                ▾
              </span>
            </button>

            {openDropdown === "spots" && (
              <div className={styles.dropdownMenu}>
                <Link
                  to="/User/UserHiddenSpot"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/UserHiddenSpot") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>🌄</span>
                  <span>View Hidden Spots</span>
                </Link>

                <Link
                  to="/User/HiddenSpot"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/HiddenSpot") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>➕</span>
                  <span>Add Hidden Spot</span>
                </Link>
              </div>
            )}
          </div>

          <div className={styles.dropdown}>
            <button
              type="button"
              className={`${styles.dropdownBtn} ${
                isDropdownActive([
                  "/User/Complaint",
                  "/User/Review",
                ])
                  ? styles.active
                  : ""
              }`}
              onClick={() => toggleDropdownMenu("feedback")}
            >
              <span className={styles.icon}>⭐</span>
              <span className={styles.label}>Feedback</span>
              <span
                className={`${styles.arrow} ${
                  openDropdown === "feedback" ? styles.arrowOpen : ""
                }`}
              >
                ▾
              </span>
            </button>

            {openDropdown === "feedback" && (
              <div className={styles.dropdownMenu}>
                <Link
                  to="/User/Complaint"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/Complaint") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>⚠️</span>
                  <span>Complaint</span>
                </Link>

                <Link
                  to="/User/Review"
                  className={`${styles.dropdownItem} ${
                    isActive("/User/Review") ? styles.activeItem : ""
                  }`}
                >
                  <span className={styles.itemIcon}>⭐</span>
                  <span>Review</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;