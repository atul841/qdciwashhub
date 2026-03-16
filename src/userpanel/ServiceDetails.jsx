import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import UserNavbar from "./UserNavbar";
import "./ServiceDetails.css";

export default function ServiceDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [allServices, setAllServices] = useState([]);
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [finalAmount, setFinalAmount] = useState(0);

  useEffect(() => {
    fetchServices();
  }, []);

  /* 🔥 Fetch All Services */
  const fetchServices = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/user/services"
    );

    setAllServices(res.data);

    const selected = res.data.find((s) => s._id === id);

    if (selected) {
      setCart([{ ...selected, quantity: 1 }]);
      setFinalAmount(selected.price);
    }
  };

  /*  Add More Service */
  const addService = (service) => {
  const exists = cart.find((item) => item._id === service._id);

  let updatedCart;

  if (exists) {
    updatedCart = cart.map((item) =>
      item._id === service._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  } else {
    updatedCart = [...cart, { ...service, quantity: 1 }];
  }

  setCart(updatedCart);
  calculateTotal(updatedCart);  // 🔥 IMPORTANT
};

  /*  Update Quantity */
  const updateQuantity = (serviceId, qty) => {
    const updatedCart = cart.map((item) =>
      item._id === serviceId
        ? { ...item, quantity: qty }
        : item
    );

    setCart(updatedCart);
    calculateTotal(updatedCart);
  };

  /*  Calculate Total */
  const calculateTotal = (cartData) => {
    const total = cartData.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setFinalAmount(total);
  };

  /*  Apply Coupon On Total */
  const applyCoupon = async () => {
  try {
    const token = localStorage.getItem("userToken");

    const res = await axios.post(
      "http://localhost:5000/api/user/apply-coupon",
      { code: coupon, price: finalAmount },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setFinalAmount(res.data.finalAmount);

    alert(`Discount Applied: ₹${res.data.discountAmount || 0}`);
  } catch (error) {
    console.log("Coupon Error =>", error);
   

    if (error.response && error.response.data) {
      alert(error.response.data.message || "Coupon failed");
    } else {
      alert("Server not responding");
    }
  }
};

  if (!cart.length) return <div>Loading...</div>;

  return (
    <>
      <UserNavbar />

      <div className="details-container">
        <h2>Selected Services</h2>

        {cart.map((item) => (
          <div key={item._id} className="cart-item">
            <h4>{item.name}</h4>
            <p>₹ {item.price}</p>

            <div>
              <button
                onClick={() =>
                  updateQuantity(item._id, item.quantity - 1)
                }
                disabled={item.quantity <= 1}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  updateQuantity(item._id, item.quantity + 1)
                }
              >
                +
              </button>
            </div>
          </div>
        ))}

        <h3>Add More Services</h3>

        <div className="service-list">
          {allServices.map((service) => (
            <button
              key={service._id}
              onClick={() => addService(service)}
            >
              {service.name} - ₹ {service.price}
            </button>
          ))}
        </div>

        <hr />

        <input
          placeholder="Enter Coupon"
          onChange={(e) => setCoupon(e.target.value)}
        />
        <button onClick={applyCoupon}>Apply Coupon</button>

        <h2>Total Amount: ₹ {finalAmount}</h2>

        <button
          onClick={() =>
            navigate("/user/payment", {
              state: {
                cart,
                finalAmount,
              },
            })
          }
        >
          Proceed to Payment
        </button>
      </div>
    </>
  );
}