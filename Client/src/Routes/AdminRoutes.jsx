import { Route, Routes } from "react-router"
import Accomadation from "../Admin/Pages/Accomadation/Accomadation"
import City from "../Admin/Pages/City/City"
import Country from "../Admin/Pages/Country/Country"
import Gallery from "../Admin/Pages/Gallery/Gallery"
import Location from "../Admin/Pages/Location/Location"
import Package from "../Admin/Pages/Package/Package"
import PackageLocation from "../Admin/Pages/PackageLocation/PackageLocation"
import ViewBooking from "../Admin/Pages/ViewBooking/ViewBooking"
import ViewUser from "../Admin/Pages/ViewUser/ViewUser"
import AdminDashboard from "../Admin/Pages/AdminDashboard/AdminDashboard"
import ViewComplaint from "../Admin/Pages/ViewComplaint/ViewComplaint"
import AdminReg from "../Admin/Pages/AdminReg/AdminReg"
import PackageGallery from "../Admin/Pages/PackageGallery/PackageGallery"
import VerifyHiddenSpot from "../Admin/Pages/VerifyHiddenSpot/VerifyHiddenSpot"
import Activity from "../Admin/Pages/Activity/Activity"
import ComplaintReply from "../Admin/Pages/ComplaintReply/ComplaintReply"
import AdminHome from "../Admin/Pages/AdminHome/AdminHome"

const AdminRoutes = () =>{
    return(
       <Routes>
        <Route path="" element={<AdminHome/>}/>
        <Route path="accomadation/:packageId" element={<Accomadation/>}/>
        <Route path="city" element={<City/>}/>
        <Route path="Country" element={<Country/>}/>
        <Route path="Gallery/:locationId" element={<Gallery/>}/>
        <Route path="pacgallery/:packageId" element={<PackageGallery/>}/>
        <Route path="Loc" element={<Location/>}/>
        <Route path="pack" element={<Package/>}/>
        <Route path="packloc/:packageId" element={<PackageLocation/>}/>
        <Route path="viewbooking" element={<ViewBooking/>}/>
        <Route path="viewuser" element={<ViewUser/>}/>
        <Route path="activity/:locationId" element={<Activity/>}/>
        <Route path="viewcomplaint" element={<ViewComplaint/>}/>
         <Route path="AdminReg" element={<AdminReg/>}/>
         <Route path="viewhidden" element={<VerifyHiddenSpot/>}/>
         <Route path="/admin/complaintReply/:id" element={<ComplaintReply />} />
       </Routes>
    )
}
export default AdminRoutes