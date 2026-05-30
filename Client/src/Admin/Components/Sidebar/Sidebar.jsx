import React, { useEffect, useMemo, useState } from "react";
import styles from "./Sidebar.module.css";
import { Link, useLocation } from "react-router";

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);


  
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const menuItems = useMemo(
    () => [
      { path: "/Admin/Country", label: "Country", icon: "🌍", key: "Country" },
      { path: "/Admin/City", label: "City", icon: "🏙", key: "City" },
      { path: "/Admin/loc", label: "Location", icon: "📍", key: "Location" },
      { path: "/Admin/pack", label: "Package", icon: "📦", key: "Package" },
      { path: "/Admin/ViewComplaint", label: "View Complaint", icon: "👁️", key: "Complaint" },
      { path: "/Admin/Viewhidden", label: "VerifyHiddenSpot", icon: "👁️", key: "Verify HiddenSpot" },
      { path: "/Admin/Viewbooking", label: "View Booking", icon: "👁️", key: "ViewBooking" },
    ],
    []
  );

  const activeKey = useMemo(() => {
    const path = location.pathname;
    const exact = menuItems.find((m) => m.path === path);
    if (exact) return exact.key;
    const prefix = menuItems.find((m) => path.startsWith(m.path));
    return prefix ? prefix.key : "";
  }, [location.pathname, menuItems]);

  // Desktop => always open
  // Mobile  => controlled by isOpen
  const showSidebar = isMobile ? isOpen : true;

  return (
    <>
      {/* Overlay closes sidebar (mobile only) */}
      {isMobile && showSidebar && <div className={styles.overlay} onClick={onClose} />}

      <aside className={`${styles.sidebar} ${showSidebar ? styles.open : ""}`}>
        <div className={styles.sidebarHeader}>
          <div className={styles.brandCard}>
            <div className={styles.brandAvatar}>PB</div>
            <div className={styles.brandText}>
              <h3 className={styles.brandTitle}>Package Booking</h3>
              <p className={styles.brandSub}>Admin Dashboard</p>
            </div>
          </div>
        </div>

        <ul className={styles.menuList}>
          {menuItems.map((item) => (
            <li key={item.key} className={styles.menuItem}>
              <Link
                to={item.path}
                className={`${styles.menuLink} ${activeKey === item.key ? styles.active : ""}`}
                onClick={() => {
                  if (isMobile) onClose?.(); // close on click in mobile
                }}
              >
                <span className={styles.emoji}>{item.icon}</span>
                <span className={styles.menuText}>{item.label}</span>
                {activeKey === item.key && <span className={styles.activeDot} />}
              </Link>
            </li>
          ))}
        </ul>

        <div className={styles.sidebarFooter}>
          <p>© 2026 Package Booking</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;