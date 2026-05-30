import { Route, Routes } from "react-router"
import UserReg from "../Guest/Pages/UserReg/UserReg"
import Login from "../Guest/Pages/Login/Login"
import GuestHomePage from "../Guest/Pages/GuestHomePage/GuestHomePage"


const GuestRoutes = () =>{
    return(
         <Routes>
            <Route path="UserRegistration" element={<UserReg/>}/>
            <Route path="Login" element={<Login/>}/>
            <Route path="" element={<GuestHomePage/>}/>
       </Routes>
    )
}
export default GuestRoutes