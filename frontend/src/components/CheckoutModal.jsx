import React, { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { X, ShieldCheck, CreditCard } from "lucide-react";

export default function CheckoutModal({ isOpen, onClose, car, bookingDates, onBookingSuccess }) {
  const { currentUser } = useContext(AuthContext);

  // CC Input Form states
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  // Payment states
  const [checkoutState, setCheckoutState] = useState("idle"); // idle, processing, success
  const [receiptData, setReceiptData] = useState(null);

  // Helper date conversions
  const getDaysBetween = (startStr, endStr) => {
    if (!startStr || !endStr) return 0;
    const start = new Date(startStr + "T00:00:00");
    const end = new Date(endStr + "T00:00:00");
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const days = car && bookingDates.start && bookingDates.end ? getDaysBetween(bookingDates.start, bookingDates.end) : 0;
  const subtotal = car ? car.price * days : 0;
  const fee = 25.00;
  const tax = Math.round((subtotal + fee) * 0.08);
  const total = subtotal + fee + tax;

  useEffect(() => {
    if (isOpen) {
      setCheckoutState("idle");
      setCardName("");
      setCardNumber("");
      setCardExpiry("");
      setCardCvc("");
      setReceiptData(null);
    }
  }, [isOpen]);

  if (!isOpen || !car) return null;

  const handleCardNumberInput = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    let formatted = "";
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) formatted += " ";
      formatted += value[i];
    }
    setCardNumber(formatted);
  };

  const handleExpiryInput = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) {
      setCardExpiry(value.substring(0, 2) + "/" + value.substring(2, 4));
    } else {
      setCardExpiry(value);
    }
  };

  const handleCvcInput = (e) => {
    setCardCvc(e.target.value.replace(/\D/g, "").substring(0, 4));
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setCheckoutState("processing");

    try {
      const response = await API.post("/bookings", {
        carId: car._id,
        carName: `${car.brand} ${car.model}`,
        startDate: bookingDates.start,
        endDate: bookingDates.end,
        totalDays: days,
        totalPrice: total,
        paymentMethod: "Credit Card"
      });

      // Latency simulation
      setTimeout(() => {
        setReceiptData(response.data);
        setCheckoutState("success");
      }, 1800);
    } catch (err) {
      console.error("Booking payment processing failed:", err);
      setCheckoutState("idle");
      alert("Payment simulation failed. Please try again.");
    }
  };

  const handleReceiptClose = () => {
    onClose();
    if (onBookingSuccess) onBookingSuccess();
  };

  return (
    <>
      {/* Checkout Input Modal */}
      {checkoutState === "idle" && (
        <div className="modal-overlay">
          <div className="modal-container checkout-modal-container">
            <button className="modal-close" onClick={onClose}>
              <X size={20} />
            </button>

            <div className="checkout-modal-layout">
              {/* Checkout Form */}
              <div className="checkout-form-section">
                <h2>Complete Your Booking</h2>
                <p className="section-subtitle">Confirm details and process your payment simulation below.</p>

                <form onSubmit={handlePaymentSubmit} className="checkout-form">
                  <div className="form-section-title">
                    Contact Information
                  </div>
                  <div className="form-row">
                    <div className="form-group col-6">
                      <label className="required-field">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={currentUser?.name || ""}
                        disabled
                        required
                      />
                    </div>
                    <div className="form-group col-6">
                      <label className="required-field">Email Address</label>
                      <input
                        type="email"
                        className="form-control"
                        value={currentUser?.email || ""}
                        disabled
                        required
                      />
                    </div>
                  </div>

                  <div className="form-section-title">
                    Card Details (Simulation)
                  </div>
                  <div className="form-group">
                    <label className="required-field">Name on Card</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="ALEX SMITH"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value.toUpperCase())}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="required-field">Card Number</label>
                    <div className="input-icon-wrapper">
                      <CreditCard size={16} className="input-icon" />
                      <input
                        type="text"
                        className="form-control pl-icon"
                        placeholder="4111 2222 3333 4444"
                        value={cardNumber}
                        onInput={handleCardNumberInput}
                        minLength={19}
                        maxLength={19}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group col-6">
                      <label className="required-field">Expiration (MM/YY)</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="12/28"
                        value={cardExpiry}
                        onInput={handleExpiryInput}
                        minLength={5}
                        maxLength={5}
                        required
                      />
                    </div>
                    <div className="form-group col-6">
                      <label className="required-field">CVC</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="123"
                        value={cardCvc}
                        onInput={handleCvcInput}
                        minLength={3}
                        maxLength={4}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-block btn-lg">
                    Securely Pay & Confirm Reservation
                  </button>
                </form>
              </div>

              {/* Booking Summary Column */}
              <div className="checkout-summary-section">
                <h2>Booking Summary</h2>

                <div className="summary-vehicle-card">
                  <div className="summary-thumb">
                    <img src={car.image} alt={`${car.brand} ${car.model}`} />
                  </div>
                  <div className="summary-name">
                    <span>{car.category}</span>
                    <h4>{car.brand} {car.model}</h4>
                  </div>
                </div>

                <div className="summary-dates-card">
                  <div className="summary-date-row">
                    <span>Pickup:</span>
                    <strong>{formatDateDisplay(bookingDates.start)}</strong>
                  </div>
                  <div className="summary-date-row">
                    <span>Return:</span>
                    <strong>{formatDateDisplay(bookingDates.end)}</strong>
                  </div>
                  <div className="summary-date-row">
                    <span>Duration:</span>
                    <strong>{days} {days > 1 ? "Days" : "Day"}</strong>
                  </div>
                </div>

                <div className="pricing-table">
                  <div className="price-row">
                    <span>Daily Rental:</span>
                    <span>${car.price} x {days} days</span>
                  </div>
                  <div className="price-row">
                    <span>Service Fee:</span>
                    <span>${fee.toFixed(2)}</span>
                  </div>
                  <div className="price-row">
                    <span>Taxes & VAT (8%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="price-row total">
                    <span>Estimated Total:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="guarantee-note" style={{ display: "flex", gap: 10 }}>
                  <ShieldCheck size={28} style={{ color: "var(--success)", flexShrink: 0 }} />
                  <div>
                    <strong>Best Price Guaranteed</strong>
                    <p style={{ marginTop: 4, fontSize: "0.75rem", lineHeight: 1.3 }}>RideRent guarantees the highest security standards. The reservation will be finalized instantly.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Process & Success Overlay Dialog */}
      {(checkoutState === "processing" || checkoutState === "success") && (
        <div className="modal-overlay">
          <div className="transaction-modal-card">
            {checkoutState === "processing" && (
              <div className="processing-content">
                <div className="pulse-loader"></div>
                <h3>Processing Payment</h3>
                <p>Connecting to secure payment gateway. Please do not close this window...</p>
              </div>
            )}

            {checkoutState === "success" && receiptData && (
              <div className="success-content">
                <div className="success-checkmark">
                  <div className="check-icon">
                    <span className="icon-line line-tip"></span>
                    <span className="icon-line line-long"></span>
                    <div className="icon-circle"></div>
                    <div className="icon-fix"></div>
                  </div>
                </div>
                <h2>Booking Confirmed!</h2>
                <p className="success-desc">Your payment simulation was processed successfully. Thank you for renting with RideRent!</p>

                <div className="receipt-box">
                  <div className="receipt-title">
                    <span>TRANSACTION RECEIPT</span>
                    <span>ID: {receiptData.bookingId}</span>
                  </div>
                  <div className="receipt-row">
                    <span>Vehicle:</span>
                    <strong>{receiptData.carName}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>Renter:</span>
                    <strong>{receiptData.userName} ({receiptData.userEmail})</strong>
                  </div>
                  <div className="receipt-row">
                    <span>Rental Period:</span>
                    <strong>{formatDateDisplay(receiptData.startDate)} - {formatDateDisplay(receiptData.endDate)}</strong>
                  </div>
                  <div className="receipt-row">
                    <span>Duration:</span>
                    <strong>{receiptData.totalDays} {receiptData.totalDays > 1 ? "Days" : "Day"}</strong>
                  </div>
                  <div className="receipt-row" style={{ borderTop: "1px dashed var(--border-color)", paddingTop: 8, marginTop: 8 }}>
                    <span>Amount Charged:</span>
                    <strong className="text-gradient" style={{ fontSize: "1.1rem" }}>${receiptData.totalPrice.toFixed(2)}</strong>
                  </div>
                </div>

                <button className="btn btn-primary btn-block btn-lg" onClick={handleReceiptClose}>
                  Go to My Bookings
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
