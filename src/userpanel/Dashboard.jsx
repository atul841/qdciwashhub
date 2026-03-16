// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import UserNavbar from "./UserNavbar";
// import "./user.css";

// export default function Dashboard() {
//   const [services, setServices] = useState([]);
//   const [stores, setStores] = useState([]);
//   const [selectedStore, setSelectedStore] = useState(null);
//   const navigate = useNavigate();
  
//   useEffect(() => {
//     getLocationAndStores();
//   }, []);
  
  
//   const getLocationAndStores = () => {
//     if (!navigator.geolocation) {
//       alert("Geolocation not supported");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         fetchNearbyStores(latitude, longitude);
//       },
//       () => {
//         alert("Location permission denied");
//       }
//     );
//   };

 
//   const fetchNearbyStores = async (lat, lng) => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/user/stores/nearby?lat=${lat}&lng=${lng}`
//       );
  
//       setStores(res.data);
//     } catch (error) {
//       console.log("Store fetch error", error);
//     }
//   };

  
//   const handleStoreSelect = async (store) => {
//     setSelectedStore(store);
   
//     try {
//       const res = await axios.get(   
//         `http://localhost:5000/api/user/services?storeId=${store._id}`
//       );

//       setServices(res.data);
//     } catch (error) {
//       console.log("Service fetch error", error);
//     }
//   };

//   return (
//     <>
//       <UserNavbar />
    
//       <div className="dashboard-container">
//         {!selectedStore ? (
//           <>
//             <h2>Select Nearby Store</h2>

//             <div className="store-grid">
//               {stores.map((store) => (
//                 <div key={store._id} className="store-card">
//                   <h3>{store.name}</h3>
//                   <p>{store.address}</p>
//                   <button onClick={() => handleStoreSelect(store)}>
//                     Select Store
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </>
//         ) : (
//           <>
//             <h2>
//               Services - {selectedStore.name}
//             </h2>

//             <button
//               className="change-store-btn"
//               onClick={() => {
//                 setSelectedStore(null);
//                 setServices([]);
//               }}
//             >
//               Change Store
//             </button>

//             <div className="service-grid">
//               {services.map((service) => (
//                 <div className="service-card" key={service._id}>
//                   <img
//                     src={service.icon || "/placeholder.png"}
//                     alt=""
//                   />
//                   <h3>{service.name}</h3>
//                   <p>₹ {service.price}</p>
//                   <button
//                     onClick={() =>
//                       navigate(`/user/service/${service._id}`)
//                     }
//                   >
//                     View Details
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}
//       </div>
//     </>
//   );
// } 

import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import UserNavbar from "./UserNavbar";
import "./user.css";

export default function Dashboard() {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();
  
  useEffect(() => { 
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/user/services"
    );
    setServices(res.data);
  }; 
  
  
  return (
    <>
      <UserNavbar />

      <div className="dashboard-container">
        <h2>Available Services</h2>

        <div className="service-grid">
          {services.map((service) => (
            <div className="service-card" key={service._id}>
              <img src={service.icon || "/placeholder.png"} alt="" />
              <h3>{service.name}</h3>
              <p>₹ {service.price}</p>
              <button
                onClick={() =>
                  navigate(`/user/service/${service._id}`)
                }
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}   

