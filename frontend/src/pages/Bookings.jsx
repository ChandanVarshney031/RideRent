import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { Search, CheckCircle2, Frown } from "lucide-react";

export default function Bookings({ onOpenAuth }) {
  const { currentUser } = useContext(AuthContext);
  const [emailInput, setEmailInput] = useState("");
  const [searchedEmail, setSearchedEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Helper date display
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const loadUserBookings = async () => {
    try {
      setLoading(true);
      const response = await API.get("/bookings");
      setBookings(response.data);
      setHasSearched(true);
    } catch (err) {
      console.error("Error loading user bookings:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      loadUserBookings();
    } else {
      setBookings([]);
      setHasSearched(false);
      setSearchedEmail("");
    }
  }, [currentUser]);

  const handleLookupSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!emailInput) return;

    try {
      setLoading(true);
      const response = await API.get(`/bookings/lookup?email=${emailInput.trim().toLowerCase()}`);
      setBookings(response.data);
      setSearchedEmail(emailInput.trim().toLowerCase());
      setHasSearched(true);
    } catch (err) {
      console.error("Lookup bookings failed:", err);
      alert("Error searching reservations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (id) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    try {
      await API.put(`/bookings/${id}/cancel`);
      if (currentUser) {
        loadUserBookings();
      } else {
        handleLookupSubmit();
      }
    } catch (err) {
      console.error("Cancellation failed:", err);
      alert("Failed to cancel booking. Please try again.");
    }
  };

  return (
    <section id="bookings-view" className="app-view active">
      <div className="view-header">
        <h2 className="view-title">Manage Your Bookings</h2>
        <p className="view-description">View, track, or cancel your active rental orders instantly.</p>
      </div>

      {/* Booking Lookup Card */}
      <div className="booking-lookup-card">
        {currentUser ? (
          <>
            <h3>
              <CheckCircle2 size={18} style={{ color: "var(--success)", marginRight: 8, display: "inline-block", verticalAlign: "middle" }} />
              Secure Personal Rentals
            </h3>
            <p>
              Logged in as <strong className="text-gradient">{currentUser.name} ({currentUser.email})</strong>. Managing your premium vehicle reservations.
            </p>
          </>
        ) : (
          <>
            <h3>
              <Search size={18} style={{ marginRight: 8, display: "inline-block", verticalAlign: "middle" }} />
              Locate Your Rentals
            </h3>
            <p>
              Enter the email address you used to book your car to view details and history. Or{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenAuth();
                }}
                style={{ color: "var(--accent-primary)", fontWeight: 600, textDecoration: "none" }}
              >
                Sign In
              </a>{" "}
              for instant access.
            </p>
            <form onSubmit={handleLookupSubmit} className="lookup-form-row" style={{ display: "flex", gap: 12, marginTop: 12 }}>
              <input
                type="email"
                className="form-control"
                placeholder="your.email@example.com"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Search Bookings
              </button>
            </form>
          </>
        )}
      </div>

      {/* Results Section */}
      {hasSearched && (
        <div className="lookup-results-section" id="lookup-results-section">
          <h3 className="results-title">
            Bookings associated with{" "}
            <span className="text-gradient">{currentUser ? currentUser.email : searchedEmail}</span>
          </h3>

          {loading ? (
            <div style={{ textAlign: "center", padding: 32 }}>
              <div className="pulse-loader" style={{ margin: "0 auto" }}></div>
            </div>
          ) : bookings.length === 0 ? (
            <div className="bookings-list-grid" style={{ display: "block" }}>
              <div className="empty-state-card col-span-full" style={{ padding: 32, textAlign: "center", color: "var(--text-secondary)", width: "100%" }}>
                <p>No bookings found.</p>
              </div>
            </div>
          ) : (
            <div className="bookings-list-grid" id="customer-bookings-list">
              {bookings.map((booking) => {
                const isCancelable = booking.status !== "Cancelled" && booking.status !== "Completed";
                return (
                  <div key={booking._id} className="booking-card">
                    <div className="booking-card-header">
                      <div>
                        <span className="booking-id-tag">ID: {booking.bookingId}</span>
                        <h4>{booking.carName}</h4>
                      </div>
                      <span className={`badge badge-${booking.status.toLowerCase()}`}>{booking.status}</span>
                    </div>
                    <div className="booking-meta-row">
                      <div className="meta-item">
                        <label>Pickup Date</label>
                        <span>{formatDateDisplay(booking.startDate)}</span>
                      </div>
                      <div className="meta-item">
                        <label>Return Date</label>
                        <span>{formatDateDisplay(booking.endDate)}</span>
                      </div>
                    </div>
                    <div className="booking-financials">
                      <div className="financial-label">
                        Total cost ({booking.totalDays} {booking.totalDays > 1 ? "days" : "day"})<br />
                        <span className={`badge badge-${booking.paymentStatus.toLowerCase()}`} style={{ marginTop: 4 }}>
                          {booking.paymentStatus}
                        </span>
                      </div>
                      <div className="financial-amount">${booking.totalPrice}</div>
                    </div>
                    <div className="booking-card-footer">
                      {isCancelable && (
                        <button
                          className="btn btn-secondary btn-sm btn-cancel-booking"
                          onClick={() => handleCancelBooking(booking._id)}
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
