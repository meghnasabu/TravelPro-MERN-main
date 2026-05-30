import React from 'react'
import Sidebar from '../../Components/Sidebar/SideBar'
import AdminRoutes from '../../../Routes/AdminRoutes'
import AdminNavbar from '../../Components/Navbar/Navbar'


const AdminDashboard= () => {
  return (
    <div>
      
      <div className={Styles.container}>
        {/* <AdminNavbar/> */}
        </div>
        <div className={Styles.container2}>
          {/* <Sidebar/> */}

          <div className={Styles.maincontainer} >
            {/* <AdminRoutes/> */}
          </div>
      </div>
    </div>
  )
}

export default AdminDashboard