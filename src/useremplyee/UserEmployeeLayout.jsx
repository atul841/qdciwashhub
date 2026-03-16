// import { useEffect, useState } from "react";
// import Sidebar from "./components/Sidebar";
// import Topbar from "./components/Topbar";
// import Dashboard from "./components/Dashboard";
// import EmployeeLogin from "./components/EmployeeLogin";
// import "./css/dashboard.css"; 
// import AddCustomer from './components/AddCustomer'

// export default function UserEmployeeLayout() {
//   // const [isLoggedIn, setIsLoggedIn] = useState(false);

//   // useEffect(() => {
    
//   //   const token = sessionStorage.getItem("employeeToken");
//   //   if (token) {
//   //     setIsLoggedIn(true);
//   //   }
//   // }, []);

  
//   // if (!isLoggedIn) {
//   //   return <EmployeeLogin onSuccess={() => setIsLoggedIn(true)} />;
//   // }

//   // ✅ Login ho gaya → Dashboard layout dikhao
//   return (
//     <div className="layout">
//       <Sidebar />
//       <div className="main-content">
//         <Topbar />
//         <Dashboard /> 
//         <Route path="/add-customer" element={<AddCustomer />} />
//       </div>
//     </div>
//   );
// }   




import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import AddCustomer from "./components/AddCustomer";
import "./css/dashboard.css";

export default function UserEmployeeLayout() {

  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <Topbar /> 
     
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/addcustomer" element={<AddCustomer />} />
        </Routes>

      </div>
    </div>
  );
}