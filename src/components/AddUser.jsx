import { useEffect, useState } from "react";
import axios from "axios";
import RolePicker from "./RolePicker";
import "../css/AddUser.css";
import "../css/Permissions.css";
import api from "../api/axiosConfig";      


const PERMISSION_SCHEMA = {
  Customer: [
    "Active/Passive Customer",
    "Add New",
    "All",
    "Customer Advances",
    "Customer Preferences",
    "Customer Statement",
    "Customers Rating",
    "Merge",
    "Send Promotional Sms",
  ],
  Drop: ["Cancel Order", "Edit Order"],
  Process: [
    "Packing Stickers",
    "Pending for Finishing",
    "Print QR Tags",
    "Receive from Workshop",
    "Send to Workshop",
    "Workshop Note",
  ],
  Pickup: [
    "Assign To Driver",
    "Home Drop Off Scheduler",
    "Home Pick Up Scheduler",
    "Multiple Payment And Delivery",
    "Order Log",
  ],
  Account: [
    "Accounts Receivable",
    "Cash/Day Book",
    "Detail Cash/Day Book",
    "Expenses",
    "Income",
    "Payment Type",
    "Tax Report",
  ],
  Reports: [
    "App Customer Feedback",
    "Category Wise Report",
    "Customers at Risk",
    "Daily Customer Addition",
    "Feedback Report",
    "Garment details",
    "Garment Status",
    "Garment Wise",
    "Invoice Statement",
    "Login History",
    "Marked Ready by User",
    "Order by locality",
    "Orders",
    "Payment Adjustment",
    "Pending Stock",
    "Sales and Delivery",
    "Sales Return Report",
    "Service And Garment",
    "Service Wise Order",
    "Stock Reconciliation",
    "Without Ticket Delivery",
  ],
  Master: [
    "Brand",
    "Colours",
    "Garment Checking Staff",
    "Garment Descriptions",
    "Garment Return Cause",
    "Holidays",
    "Payment Adjustment Type",
    "Payment Mode Types",
    "Price List",
    "Store Information",
  ], 
  Admin: [
    "Accss Authentication",
    "Change Password",
    "Daily Dashboard" , 
    "Design Tag" , 
    "Discount Restriction",
    "Email and Mobile App Notifications",
    "Email Configuration", 
    "Growth Mate Engage (Live Agent)",
    "Mobile App Content Setup",
    "Package", 
    "Payment Gateway Setup",
    "QDC Marketplace",
    "Referral-Statistics",
    "Search Invoice",
    "Set Up",
    "SMS Configuration",
    "Sticker Configuration",
    "Subscription",
  ], 
  Coupon:[
    "Redemption"

  ], 
  Attendance:[
    "Attendance",
    "Employees",
    "Salary/Payout",
  ], 
  Permission :[
    'Order Generation - Ask for advance payment before creating order',
     " Order Delivery - Ask for payment before delivering garments",
     "Take full payment first, then allow to deliver garments",
     "Allow user to accept payment",
     "Allow user to create new orders",
     "Allow user to deliver garments",
     "Allow user to search order by pressing F2 key",
     "Allow users to edit before ready stage (workshop orders can not be edit)",
     "Hide details after order is completed",
     "Make garment scanning mandatory in delivery screen",
     "User can change prices in dry-cleaning orders",
     "User can change prices in laundry orders",
  ] ,
  Finance :[
    "Allow user to delete payments of an order and then accept it again for correction",
    "Allow user to edit or delete expenses and income entries",
    "Allow users to create new ledgers for expenses and income entries",

  ],
  Home:[
   "Allow user to cancel drop off",
   "Allow user to cancel pick up",
   "Allow user to clear drop off",
   "Allow user to clear pick up",
   "Allow user to complete drop off",
   "Allow user to complete pick up",
   "Allow user to reschedule drop off",
   "Allow user to reschedule pick up"

  ], 
  Operations:[
  "Allow user to return unprocessed garments",
  "Pending for Finishing screen: allow (Move All) garment button",
  "Pending for Finishing screen: allow (Move Selected) garment button",
  "Receive from workshop screen: allow (Move All) garment button",
  "Receive from workshop screen: allow (Move Selected) garment button",
  "Send to workshop screen: allow (Move All) garment button",
  "Send to workshop screen: allow (Move Selected) garment button",
  ], 
  Administration:[
   "Allow user to access analytics dashboard",
    "Stock Reconciliation function to be active on one terminal at any given instance",

  ] , 
  Pilferage:[ 
   "Allow user to adjust customer advance balance",
   "Allow user to adjust loyalty point",
   "Allow user to change / update customer name",
   "Allow user to change customer communication preferences",
   "Allow User to change customer email id",
   "Allow User to change customer mobile number",
   "Allow user to change default discount for a customer",
   "Allow user to change price for top up services",
   "Allow user to change price list for a customer",
   "Allow user to change price list while creating orders",
   "Allow user to change sms option at booking ready and delivery screen",
   "Allow user to control discount or adjustments in delivery screen",
   "Allow user to control discount while creating orders",
   "Allow user to create back date expense entry",
   "Allow user to create back date orders",
   "Allow user to deduct balance from customer wallet",
   "Allow user to deliver garments in back date",
   "Allow user to export reports in excel format",
   "Allow user to extend package date",
   "Allow user to package recharge rollback",
   "Allow user to print invoice from reports",
   "Allow user to unassign package",
   "Cancel the order only during the unprocessed stage",
   "Display customer mobile number for user access",
   "Display sum of balances (total) in reports",
  ],

};


export default function AddUser() {
  const [roles, setRoles] = useState([]);
  const [stores, setStores] = useState([]);
  const [permissions, setPermissions] = useState({});

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    role: "",
    roleName: "",
    store: "",
    storeName: "",
  });

  useEffect(() => {
     api.get("/admin/roles").then(res => setRoles(res.data));
     api.get("/admin/stores").then(res => setStores(res.data));

    
    const init = {};
    Object.keys(PERMISSION_SCHEMA).forEach(section => {
      init[section] = {};
      PERMISSION_SCHEMA[section].forEach(p => (init[section][p] = false));
    });
    setPermissions(init);
  }, []);

  const togglePermission = (section, key) => {
    setPermissions(prev => ({
      ...prev,
      [section]: { ...prev[section], [key]: !prev[section][key] },
    }));
  };

 const submit = async () => {
  const payload = {
    name: form.name,
    mobile: form.mobile,
    email: form.email,
    role: form.role,     // 👈 yahan roleId hona chahiye
    store: form.store,   // 👈 yahan storeId hona chahiye
    permissions,
  };

  console.log("Sending payload:", payload);  // 🔍 DEBUG

  try {
    await api.post("/admin/users", payload);   // ✅ yahan api use karo
    alert("User created successfully ✅");
  } catch (err) {
    console.error(err.response?.data || err.message);
    alert(err.response?.data?.message || "User create failed ❌");
  }
};


  return (
    <div className="add-user-page">
      <div className="add-user-card">
        <h2>Add User</h2>

        <div className="form-group">
          <label>User Name</label>
          <input onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>

        <div className="form-group">
          <label>Mobile</label>
          <input onChange={e => setForm({ ...form, mobile: e.target.value })} />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>

        
        <div className="form-group">
          <label>Stores</label>
          <select
            value={form.store}
            onChange={(e) => {
              const selected = stores.find(s => s._id === e.target.value);
              setForm({
                ...form,
                store: selected?._id || "",
                storeName: selected?.name || "",
              });
            }}
          >
            <option value="">Store / Workshop</option>
            {stores.map(s => (
              <option key={s._id} value={s._id}>{s.name}</option>
            ))}
          </select>
        </div>

       
<div className="form-group">
  <label>Role</label>
 <RolePicker
  roles={roles}
  value={form.roleName}
  onChange={(r) => {
    console.log("Selected Role =>", r);   
    setForm({
      ...form,
      roleName: r.name,
      role: r._id,   
    });
  }}
/>



</div>


       
<h3 style={{ marginTop: 20 }}>Permissions</h3>

<div className="permissions-wrapper">
  {Object.keys(PERMISSION_SCHEMA).map(section => {
    const allChecked = PERMISSION_SCHEMA[section].every(
      p => permissions?.[section]?.[p]
    );

    return (
      <div className="perm-box" key={section}>
        <div className="perm-header">
          <span>{section}</span>

          
          <label className="full-access">
            <input
              type="checkbox"
              checked={allChecked}
              onChange={(e) => {
                const checked = e.target.checked;

                setPermissions(prev => ({
                  ...prev,
                  [section]: PERMISSION_SCHEMA[section].reduce((acc, p) => {
                    acc[p] = checked;      
                    return acc;
                  }, {}),
                }));
              }}
            />
            Full Access
          </label>
        </div>

        <div className="perm-body">
          {PERMISSION_SCHEMA[section].map(p => (
            <div className="perm-row" key={p}>
              <span>{p}</span>
              <input
                type="checkbox"
                checked={permissions?.[section]?.[p] || false}
                onChange={() => togglePermission(section, p)}
              />
            </div>
          ))}
        </div>
      </div>
    );
  })}
</div>



        <div className="form-actions">
          <button className="btn-secondary" onClick={() => window.history.back()}>
            Cancel
          </button>
          <button className="btn-primary" onClick={submit}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
