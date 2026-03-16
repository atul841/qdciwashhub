import React, { useState } from "react";
import "../css/Marketplace.css";

export default function Marketplace() {
  const [activeTab, setActiveTab] = useState("sms");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const smsPlans = [
    { name: "Starter", price: 5000, sms: 10000, rate: 0.5 },
    { name: "Business", price: 10000, sms: 25000, rate: 0.4 },
    { name: "Corporate", price: 17500, sms: 50000, rate: 0.35, popular: true },
    { name: "Enterprise", price: 30000, sms: 100000, rate: 0.3 },
  ];

  const loyaltyPlans = [
    { name: "Basic", price: 3000, points: 5000 },
    { name: "Standard", price: 7000, points: 15000, popular: true },
    { name: "Premium", price: 12000, points: 30000 },
  ];

  const plans = activeTab === "sms" ? smsPlans : loyaltyPlans;

  return (
    <div className="marketplace-page">
      <h2 className="page-title">Integrations / Add-on / Marketplace</h2>

      {/* Tabs */}
      <div className="tabs">
        <button
          className={activeTab === "loyalty" ? "active" : ""}
          onClick={() => setActiveTab("loyalty")}
        >
          Loyalty Points
        </button>
        <button
          className={activeTab === "sms" ? "active" : ""}
          onClick={() => setActiveTab("sms")}
        >
          SMS
        </button>
      </div>

      {/* Plans */}
      <div className="plans-grid">
        {plans.map((p) => (
          <div className={`plan-card ${p.popular ? "popular" : ""}`} key={p.name}>
            {p.popular && <span className="badge">POPULAR</span>}

            <h3>{p.name}</h3>
            <h1>₹{p.price.toLocaleString()}</h1>

            {activeTab === "sms" ? (
              <>
                <p><strong>{p.sms.toLocaleString()}</strong> SMS</p>
                <p>₹ <strong>{p.rate}</strong> per SMS</p>
              </>
            ) : (
              <p><strong>{p.points.toLocaleString()}</strong> Loyalty Points</p>
            )}

            <button onClick={() => setSelectedPlan(p)}>Purchase</button>
          </div>
        ))}
      </div>

      {/* Purchase Popup (Demo) */}
      {selectedPlan && (
        <div className="purchase-modal">
          <div className="modal-box">
            <h3>Confirm Purchase</h3>
            <p>
              You are buying <b>{selectedPlan.name}</b> plan for{" "}
              <b>₹{selectedPlan.price}</b>
            </p>

            <div className="modal-actions">
              <button
                className="pay-btn"
                onClick={() => {
                  alert("Payment Success (Demo) ✅");
                  setSelectedPlan(null);
                }}
              >
                Pay Now (Test)
              </button>

              <button className="cancel-btn" onClick={() => setSelectedPlan(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
