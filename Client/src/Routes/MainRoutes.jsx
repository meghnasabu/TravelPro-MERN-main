import { Route, Routes } from "react-router"
import AdminLayout from "../Admin/AdminLayout/AdminLayout"
import GuestLayout from "../Guest/GuestLayout/GuestLayout"
import UserLayout from "../User/UserLayout/UserLayout"

const MainRoutes = () => {
    return (
        <Routes>
            
            <Route path="admin/*" element={<AdminLayout />} />
            <Route path="/*" element={<GuestLayout />} />
            <Route path="User/*" element={<UserLayout />} />
          
        </Routes>
    )
}
export default MainRoutes