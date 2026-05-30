import { Route, Routes } from "react-router"
import EditProfile from "../User/Pages/EditProfile/EditProfile"
import ChangePassword from "../User/Pages/ChangePassword/ChangePassword"
import MyProfile from "../User/Pages/MyProfile/MyProfile"
import Package from "../User/Pages/Package/Package"
import ViewMore from "../User/Pages/ViewMore/ViewMore"
import AddBooking from "../User/Pages/AddBooking/AddBooking"
import MyBooking from "../User/Pages/MyBooking/MyBooking"
import AddHiddenSpot from "../User/Pages/AddHiddenSpot/AddHiddenSpot"
import UserHiddenSpot from "../User/Pages/UserHiddenSpot/UserHiddenSpot"
import Complaint from "../User/Pages/Complaint/Complaint"
import Review from "../User/Pages/Review/Review"
import Payment from "../User/Pages/Payment/Payment"
import UserHome from "../User/Pages/UserHome/UserHome"


const UserRoutes = () => {
    return (
        <Routes>
            <Route path="" element={<UserHome />} />
            <Route path="EditProfile" element={<EditProfile />} />
            <Route path="ChangePassword" element={<ChangePassword />} />
            <Route path="MyProfile" element={<MyProfile />} />
            <Route path="Package" element={<Package />} />
            <Route path="ViewMore/:id" element={<ViewMore />} />
            <Route path="Addbook/:packageId" element={<AddBooking />} />
            <Route path="myBooking" element={<MyBooking />} />
            <Route path="hiddenspot" element={<AddHiddenSpot />} />
            <Route path="userhiddenspot" element={<UserHiddenSpot />} />
            <Route path="complaint" element={<Complaint />} />
            <Route
                path="packagereview/:packageId"
                element={<Review />}
            />            <Route path="Payment/:bookingId" element={<Payment />} />
        </Routes>
    )
}
export default UserRoutes