import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import { X, Fuel, Gauge, Users, Star, MessageSquare, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function CarDetailModal({ isOpen, onClose, car, bookingDates, setBookingDates, onProceedCheckout, onOpenAuth }) {
  const { currentUser } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [carBookings, setCarBookings] = useState([]);
  const [startDate, setStartDate] = useState(bookingDates.start || "");
  const [endDate, setEndDate] = useState(bookingDates.end || "");
  const [availabilityFeedback, setAvailabilityFeedback] = useState(null);
  const [isAvailable, setIsAvailable] = useState(false);

  // Review Form state
  const [reviewName, setReviewName] = useState(currentUser?.name || "");
  const [reviewComment, setReviewComment] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  useEffect(() => {
    if (currentUser) {
      setReviewName(currentUser.name);
    }
  }, [currentUser]);

  // Load reviews and bookings
  const loadCarData = async () => {
    if (!car) return;
    try {
      const [reviewsRes, bookingsRes] = await Promise.all([
        API.get(`/reviews/car/${car._id}`),
        API.get(`/bookings/car/${car._id}`)
      ]);
      setReviews(reviewsRes.data);
      setCarBookings(bookingsRes.data);
    } catch (err) {
      console.error("Error loading vehicle details data:", err);
    }
  };

  useEffect(() => {
    if (isOpen && car) {
      loadCarData();
      setStartDate(bookingDates.start || "");
      setEndDate(bookingDates.end || "");
      setAvailabilityFeedback(null);
      setIsAvailable(false);
    }
  }, [isOpen, car]);

  // Run availability checker
  useEffect(() => {
    if (!startDate || !endDate) {
      setAvailabilityFeedback(null);
      setIsAvailable(false);
      return;
    }

    const startReq = new Date(startDate + "T00:00:00").getTime();
    const endReq = new Date(endDate + "T23:59:59").getTime();

    if (startReq > endReq) {
      setAvailabilityFeedback({
        type: "conflict",
        message: "Return date cannot be before pickup date!"
      });
      setIsAvailable(false);
      return;
    }

    // Check collision
    const collision = carBookings.some(booking => {
      const bStart = new Date(booking.startDate + "T00:00:00").getTime();
      const bEnd = new Date(booking.endDate + "T23:59:59").getTime();
      return startReq <= bEnd && endReq >= bStart;
    });

    if (collision) {
      setAvailabilityFeedback({
        type: "conflict",
        message: "Regret! Already reserved during these dates."
      });
      setIsAvailable(false);
    } else {
      setAvailabilityFeedback({
        type: "available",
        message: "Excellent! This vehicle is available."
      });
      setIsAvailable(true);
      setBookingDates({ start: startDate, end: endDate });
    }
  }, [startDate, endDate, carBookings]);

  if (!isOpen || !car) return null;

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/reviews", {
        carId: car._id,
        userName: reviewName,
        rating: reviewRating,
        comment: reviewComment
      });
      setReviewComment("");
      setReviewRating(5);
      // Reload reviews
      loadCarData();
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  const handleRentClick = () => {
    onClose();
    if (!currentUser) {
      onOpenAuth(car);
    } else {
      onProceedCheckout(car);
    }
  };

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <div className="modal-overlay">
      <div className="modal-container detail-modal-container">
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div id="detail-modal-content">
          <div className="detail-modal-grid">
            <div className="detail-image-section">
              <img src={car.image} alt={`${car.brand} ${car.model}`} />
            </div>

            <div className="detail-info-section">
              <span className="detail-brand">{car.brand}</span>
              <h2 className="detail-title">{car.model} ({car.year})</h2>
              <p className="detail-desc">{car.description || "Indulge in premium comfort and top-tier handling."}</p>

              <div className="detail-specs-grid">
                <div className="detail-spec-pill">
                  <Fuel size={16} />
                  <div className="detail-spec-info">
                    <label>Fuel Type</label>
                    <span>{car.fuel}</span>
                  </div>
                </div>
                <div className="detail-spec-pill">
                  <Gauge size={16} />
                  <div className="detail-spec-info">
                    <label>Gearbox</label>
                    <span>{car.transmission}</span>
                  </div>
                </div>
                <div className="detail-spec-pill">
                  <Users size={16} />
                  <div className="detail-spec-info">
                    <label>Capacity</label>
                    <span>{car.seats} Passengers</span>
                  </div>
                </div>
                <div className="detail-spec-pill">
                  <Star size={16} fill="#fbbf24" color="#fbbf24" />
                  <div className="detail-spec-info">
                    <label>Rating</label>
                    <span>{car.rating ? car.rating.toFixed(1) : "5.0"} / 5.0</span>
                  </div>
                </div>
              </div>

              <div className="modal-availability-checker">
                <div className="availability-title">
                  <CheckCircle2 size={16} style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} /> Check Rental Dates
                </div>
                <div className="availability-inputs">
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>Pickup</label>
                    <input
                      type="date"
                      className="form-control"
                      min={todayStr}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "block", marginBottom: 4 }}>Return</label>
                    <input
                      type="date"
                      className="form-control"
                      min={startDate || todayStr}
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>

                {availabilityFeedback && (
                  <div className={`availability-feedback ${availabilityFeedback.type}`}>
                    {availabilityFeedback.message}
                  </div>
                )}

                <button
                  className="btn btn-primary btn-block btn-lg"
                  onClick={handleRentClick}
                  disabled={!isAvailable}
                  style={{ marginTop: 12 }}
                >
                  Rent For ${car.price}/Day
                </button>
              </div>
            </div>
          </div>

          <div className="detail-reviews-section">
            <div className="reviews-header-row">
              <h3>
                <MessageSquare size={18} style={{ color: "var(--accent-primary)", marginRight: 8, display: "inline-block", verticalAlign: "middle" }} />
                Customer Reviews ({reviews.length})
              </h3>
            </div>

            <div className="reviews-layout">
              <div className="reviews-list-col">
                <div className="reviews-list">
                  {reviews.length === 0 ? (
                    <div style={{ padding: 24, textAlign: "center", color: "var(--text-secondary)", backgroundColor: "var(--bg-secondary)", borderRadius: "var(--border-radius-md)", border: "1px dashed var(--border-color)", width: "100%" }}>
                      <p style={{ fontSize: "0.85rem" }}>No reviews yet for this vehicle. Be the first to write one!</p>
                    </div>
                  ) : (
                    reviews.map((rev) => (
                      <div key={rev._id} className="review-card">
                        <div className="review-card-header">
                          <div className="review-user-info">
                            <div className="user-avatar-initial">{rev.userName.charAt(0).toUpperCase()}</div>
                            <div className="review-user-details">
                              <span className="review-user-name">{rev.userName}</span>
                              <span className="review-date">{new Date(rev.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                            </div>
                          </div>
                          <div className="review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                size={14}
                                fill={star <= rev.rating ? "#fbbf24" : "none"}
                                color={star <= rev.rating ? "#fbbf24" : "var(--text-muted)"}
                                style={{ display: "inline-block" }}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="review-comment">{rev.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="review-form-col">
                <div className="review-form-card">
                  <h4>Share Your Experience</h4>
                  <p>Tell others what you think about renting this vehicle.</p>

                  <form onSubmit={handleReviewSubmit}>
                    <div className="form-group">
                      <label className="required-field">Your Rating</label>
                      <div className="star-rating-selector" style={{ display: "flex", gap: 4 }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            className={`star-btn ${(hoverRating || reviewRating) >= star ? "active" : ""}`}
                            onClick={() => setReviewRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            style={{ background: "none", border: "none", cursor: "pointer", padding: "4px 0" }}
                          >
                            <Star size={18} fill={(hoverRating || reviewRating) >= star ? "#fbbf24" : "none"} color={(hoverRating || reviewRating) >= star ? "#fbbf24" : "var(--text-muted)"} />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="required-field">Your Name</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Jane Doe"
                        value={reviewName}
                        onChange={(e) => setReviewName(e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="required-field">Comments</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        placeholder="Tell us about performance, cleanliness..."
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-secondary btn-block">
                      Submit Review
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
