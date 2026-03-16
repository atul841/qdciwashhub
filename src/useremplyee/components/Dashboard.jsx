import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();
 
  return (
    <div className="dashboard">
      <div className="search-box">
        <h3>Search Customer</h3>

        <div className="search-row">
          <select>
            <option>Name</option> 
            <option>Mobile</option>
            <option>Customer ID</option>
          </select>
          <input type="text" placeholder="Search" />
        </div>

        <div className="btn-row">
          <button
            className="btn-dark"
            onClick={() => navigate("/addcustomer")} 
          >
            ADD NEW CUSTOMER
          </button>

          <button className="btn-dark">DAILY DASHBOARD</button>
        </div>
      </div>

      <div className="help-box">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Impedit nulla possimus culpa, nisi quasi quam provident excepturi explicabo repudiandae id corrupti illo pariatur quae nesciunt quidem ipsam iste inventore ad.
        </p>

        <a href="#">Click here to visit support portal</a>

        <p className="danger">
          How to change order series, watch video
        </p>
      </div>
    </div>
  ); 
}