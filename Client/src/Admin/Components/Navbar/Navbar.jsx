import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import { Link, useLocation } from "react-router-dom";

const Navbar = ({ toggleSidebar }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.navbarContainer}>

        {/* LEFT */}
        <div className={styles.leftSection}>
          <button
            className={styles.menuBtn}
            onClick={toggleSidebar}
          >
            ☰
          </button>

          <Link to="/admin" className={styles.brand}>
            <div className={styles.brandIcon}>⚡</div>
            <div className={styles.brandText}>
              <h1>WELCOME ADMIN</h1>
              <span>Dashboard Overview</span>
            </div>
          </Link>
        </div>

        {/* RIGHT */}
        <div className={styles.rightSection}>
          <Link
            to="/admin/AdminReg"
            className={`${styles.actionBtn} ${
              location.pathname === "/admin/AdminReg" ? styles.active : ""
            }`}
          >
            👤 Admin Register
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Navbar;