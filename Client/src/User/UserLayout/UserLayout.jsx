import { useState } from "react";
import styles from "./UserLayout.module.css";
import UserNavbar from "../Components/Navbar/UserNavbar";
import UserRoutes from "../../Routes/UserRoutes";

const UserLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className={styles.wrapper}>
      <UserNavbar toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className={styles.container}>

        <div
          className={`${styles.main} ${sidebarOpen ? styles.shift : ""
            }`}
        >
          <UserRoutes />
        </div>
      </div>
    </div>
  );
};

export default UserLayout;