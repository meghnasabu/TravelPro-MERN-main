import { useEffect, useState } from "react";
import Styles from "./AdminLayout.module.css";
import Navbar from "../Components/Navbar/Navbar";
import Sidebar from "../Components/Sidebar/Sidebar";
import AdminRoutes from "../../Routes/AdminRoutes";

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen((p) => !p);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className={Styles.page}>
      <Navbar toggleSidebar={toggleSidebar} />

      <div className={Styles.layout}>
        {/* ✅ IMPORTANT: pass onClose */}
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

        {/* Desktop always shifted, mobile not shifted */}
        <main className={`${Styles.main} ${!isMobile ? Styles.desktopShift : ""}`}>
          <AdminRoutes />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;