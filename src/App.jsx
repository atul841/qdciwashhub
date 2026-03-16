import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import DashboardSummary from "./components/DashboardSummary";
import Login from "./components/Login";
import ChangePassword from "./components/ChangePassword";
import BackupScheduler from "./components/BackupScheduler";
import Marketplace from "./components/Marketplace";
import UsersList from "./components/UsersList";
import AddUser from "./components/AddUser";
import RolesList from "./components/RolesList";
import EditRole from "./components/EditRole";
import CreateRole from "./components/CreateRole";
import ServicesList from "./components/ServicesList";
import NewServiceModal from "./components/NewServiceModal";
import CategoriesList from "./components/CategoriesList";
import AddCategoryModal from "./components/AddCategoryModal";
import EmployeesList from "./components/EmployeesList";
import SalaryPayout from "./components/SalaryPayout";
import CreateCoupon from "./components/CreateCoupon";
import UserEmployeeLayout from "./useremplyee/UserEmployeeLayout";
import UserRegister from "./userpanel/Register";
import UserLogin from "./userpanel/Login";
import UserDashboard from "./userpanel/Dashboard";
import UserServiceDetails from "./userpanel/ServiceDetails";
import UserPayment from "./userpanel/Payment"; 
import CustomerForm from "./useremplyee/components/CustomerForm"; 


export default function App() {
  const [userEmail, setUserEmail] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    const savedUser = localStorage.getItem("user");

    if (savedEmail) setUserEmail(savedEmail);
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  return (
    <BrowserRouter>
      <Routes>

         
        
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/service/:id" element={<UserServiceDetails />} />
        <Route path="/user/payment" element={<UserPayment />} />

       
        <Route path="/userEmployeeLayout" element={<UserEmployeeLayout />} />
        
       

        {!userEmail ? (
          <Route
            path="*"
            element={
              <Login
                onLogin={(email, userObj) => {
                  setUserEmail(email);
                  setUser(userObj);
                }}
              />
            }
          />
        ) : (
          <Route
            path="/*"
            element={
              <>
                <Navbar userEmail={userEmail} user={user} />
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/dashboard" element={<DashboardSummary />} />
                  <Route path="/admin/change-password" element={<ChangePassword userEmail={userEmail} />} />
                  <Route path="/admin/backup-scheduler" element={<BackupScheduler />} />
                  <Route path="/admin/marketplace" element={<Marketplace />} />
                  <Route path="/admin/users" element={<UsersList user={user} />} />
                  <Route path="/admin/users/new" element={<AddUser user={user} />} />
                  <Route path="/admin/roles" element={<RolesList user={user} />} />
                  <Route path="/admin/roles/new" element={<CreateRole />} />
                  <Route path="/admin/roles/:id/edit" element={<EditRole user={user} />} />
                  <Route path="/admin/services" element={<ServicesList />} />
                  <Route path="/admin/services/new" element={<NewServiceModal />} />
                  <Route path="/admin/garments" element={<CategoriesList />} />
                  <Route path="/admin/garments/new" element={<AddCategoryModal />} />
                  <Route path="/admin/garments/edit/:id" element={<AddCategoryModal />} />
                  <Route path="/admin/attendance/employees" element={<EmployeesList />} />
                  <Route path="/admin/attendance/salary" element={<SalaryPayout />} />
                  <Route path="/admin/coupons/new" element={<CreateCoupon />} />
                  <Route path="*" element={<Navigate to="/dashboard" />} /> 
                  <Route path="/useremplyee/CustomerForm" element={<CustomerForm/>}/>  
                  
                </Routes>
              </>
            }
          />
        )}

      </Routes>
    </BrowserRouter>
  );
}