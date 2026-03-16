import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios"; 
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./Payment.css";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();
 
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    addressLine: "",
    city: "",
    pincode: "",
  });
   
  const token = localStorage.getItem("userToken");
  
  if (!state) {
    return <h3>Invalid Access</h3>;
  }
 

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };
  
  
  const createOrder = async (paymentMode, paymentId = null) => {
    try {
      setLoading(true);

      await axios.post(
        "http://localhost:5000/api/user-orders/create",
        {
          cart: state.cart,
          finalAmount: state.finalAmount,
          paymentMethod: paymentMode,
          paymentId,
          address,

          
          storeName: state.storeName || "Default Store",
          storeCode: state.storeCode || "STR001",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Order Placed Successfully ✅");

      
      generateBill(state.cart, address, state.finalAmount);

      navigate("/user/dashboard");

    } catch (error) {
      console.log("Order Error =>", error.response);
      alert(error.response?.data?.message || "Order Failed ❌");
    } finally {
      setLoading(false);
    }
  }; 
   
    
  const placeCODOrder = () => {
    createOrder("COD");
  };
  
 
   
  /* 🔥 ONLINE PAYMENT */ 
  const payOnline = async () => {
    try {
      const order = await axios.post( 
        "http://localhost:5000/api/payments/create-razorpay-order",
        { amount: state.finalAmount },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
  
      const options = {
        key:     "YOUR_RAZORPAY_KEY",
        amount:   order.data.amount,
        currency: "INR",
        order_id: order.data.id,
        handler: function (response) {
          createOrder("ONLINE", response.razorpay_payment_id);
        },
      };
                                           
      //  const name = {                  
      //     key    : "frist order ",     
      //     amount : order.data.amount , 
      // }                                 
          
       

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      alert("Payment Failed ❌");
    }
  };

  const handleSubmit = () => {
    if (!paymentMethod) {
      alert("Select Payment Method");
      return;
    }

    if (
      !address.fullName ||
      !address.mobile ||
      !address.addressLine ||
      !address.city ||
      !address.pincode
    ) {
      alert("Please fill complete address");
      return;
    }

    if (paymentMethod === "COD") {
      placeCODOrder();
    } else {
      payOnline();
    }
  };

  /* 🔥 BILL GENERATOR */
  const generateBill = (cart, address, total) => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("QD Services Invoice", 14, 20);

    doc.setFontSize(12);
    doc.text(`Customer: ${address.fullName}`, 14, 35);
    doc.text(`Mobile: ${address.mobile}`, 14, 42);
    doc.text(`Address: ${address.addressLine}`, 14, 49);
    doc.text(`City: ${address.city}`, 14, 56);
    doc.text(`Pincode: ${address.pincode}`, 14, 63);

    const tableData = cart.map((item) => [
      item.name,
      item.quantity,
      item.price,
      item.quantity * item.price,
    ]);

    autoTable(doc, {
      startY: 75,
      head: [["Service", "Qty", "Price", "Total"]],
      body: tableData,
    });

    doc.text(
      `Final Amount: ₹ ${total}`,
      14,
      doc.lastAutoTable.finalY + 10
    );

    doc.save("invoice.pdf");
  };  

  return (
    <div className="payment-container">
      <h2>Amount: ₹ {state.finalAmount}</h2>

      <h3>Select Payment Method</h3>

      <button onClick={() => setPaymentMethod("ONLINE")}>
        Pay Online
      </button>

      <button onClick={() => setPaymentMethod("COD")}>
        Cash On Delivery
      </button>

      {paymentMethod && (
        <div className="address-section">
          <h3>Delivery Address</h3>

          <input
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            name="mobile"
            placeholder="Mobile"
            onChange={handleChange}
          />

          <input
            name="addressLine"
            placeholder="Address"
            onChange={handleChange}
          />

          <input
            name="city"
            placeholder="City"
            onChange={handleChange}
          />

          <input
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
          />

          <button onClick={handleSubmit} disabled={loading}>
            {loading ? "Processing..." : "Submit Order"}
          </button>
        </div>
      )}
    </div>
  );
}