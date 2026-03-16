import { useState } from "react";
import axios from "axios"; 
import '../css/addcustomer.css'

export default function AddCustomer() {

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    state: "",
    pincode: ""
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };

  const saveCustomer = async () => {
    try {

      await axios.post(
        "http://localhost:5000/api/customers",
        customer
      );

      alert("Customer Saved");

    } catch (err) {
      alert("Error saving customer");
    }
  };

  return (
    <div className="customer-form">

      <h2>Customer Create / Update / Delete</h2>

      <input
        type="text"
        name="name"
        placeholder="Customer Name"
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        onChange={handleChange}
      />

      <textarea
        name="address"
        placeholder="Address"
        onChange={handleChange}
      />

      <input
        type="text"
        name="state"
        placeholder="State"
        onChange={handleChange}
      />

      <input
        type="text"
        name="pincode"
        placeholder="Pin Code"
        onChange={handleChange}
      />

      <button onClick={saveCustomer}>Save</button>

    </div>
  );
}