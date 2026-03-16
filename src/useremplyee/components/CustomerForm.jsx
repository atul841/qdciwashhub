import React, { useState } from "react";
import axios from "axios";
import "../css/customer.css";

export default function CustomerForm() {

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    area: "",
    state: "",
    pincode: "",
    membershipId: "",
    birthday: "",
    anniversary: "",
    remarks: "",
    homeDelivery: "No"
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value
    });
  };
 
 

  const saveCustomer = async () => {
    try {
      await axios.post("http://localhost:5000/api/customer", customer);
      alert("Customer Saved");
    } catch (err) {
      console.log(err);
    }
  };

  return (

<div className="container-fluid mt-3">

<div className="card">

<div className="card-header bg-primary text-white">
Customer Create/Update/Delete
</div>

<div className="card-body">

<div className="row">

{/* LEFT SIDE */}

<div className="col-md-6">

<div className="form-group mb-2">
<label>Name</label>
<input
type="text"
className="form-control"
name="name"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Address</label>
<textarea
className="form-control"
name="address"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Area Location</label>
<input
className="form-control"
name="area"
onChange={handleChange}
/>
</div>

<div className="row">

<div className="col-md-6">
<label>State</label>
<select
className="form-control"
name="state"
onChange={handleChange}
>
<option>Uttar Pradesh</option>
<option>Delhi</option>
<option>Bihar</option>
</select>
</div>

<div className="col-md-6">
<label>Pin Code</label>
<input
className="form-control"
name="pincode"
onChange={handleChange}
/>
</div>

</div>

<div className="form-group mt-2">
<label>Phone</label>
<input
className="form-control"
name="phone"
onChange={handleChange}
/>
</div>

<div className="form-group mt-2">
<label>Email</label>
<input
className="form-control"
name="email"
onChange={handleChange}
/>
</div>

</div>


{/* RIGHT SIDE */}

<div className="col-md-6">

<div className="form-group mb-2">
<label>Membership ID</label>
<input
className="form-control"
name="membershipId"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Birthday</label>
<input
type="date"
className="form-control"
name="birthday"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Anniversary</label>
<input
type="date"
className="form-control"
name="anniversary"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Remarks</label>
<input
className="form-control"
name="remarks"
onChange={handleChange}
/>
</div>

<div className="form-group mb-2">
<label>Home Delivery</label>
<select
className="form-control"
name="homeDelivery"
onChange={handleChange}
>
<option>No</option>
<option>Yes</option>
</select>
</div>

</div>

</div>

<button
className="btn btn-success mt-3"
onClick={saveCustomer}
>
Save
</button>

</div>

</div>

</div>

  );
}