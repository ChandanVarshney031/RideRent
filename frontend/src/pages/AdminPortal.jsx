import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import {
  ShieldAlert,
  LogIn,
  Home,
  PlusCircle,
  Banknote,
  CalendarRange,
  CarFront,
  Percent,
  Search,
  Check,
  X,
  DollarSign,
  Edit3,
  Trash2,
  ListOrdered,
  Settings2,
  Star
} from "lucide-react";

export default function AdminPortal({ onOpenAuth, onNavigateHome }) {
  const { currentUser } = useContext(AuthContext);
  
  // Dashboard stats states
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalEarnings: 0,
    activeRentals: 0,
    totalFleet: 0,
    availabilityRate: 100
  });

  // Admin View state
  const [activeTab, setActiveTab] = useState("tab-bookings");
  const [bookingsSearch, setBookingsSearch] = useState("");
  const [inventorySearch, setInventorySearch] = useState("");

  // Editor Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingCar, setEditingCar] = useState(null);

  // Car form field inputs
  const [formBrand, setFormBrand] = useState("");
  const [formModel, setFormModel] = useState("");
  const [formYear, setFormYear] = useState("");
  const [formCategory, setFormCategory] = useState("SUV");
  const [formPrice, setFormPrice] = useState("");
  const [formFuel, setFormFuel] = useState("Petrol");
  const [formTransmission, setFormTransmission] = useState("Automatic");
  const [formSeats, setFormSeats] = useState("5");
  const [formImage, setFormImage] = useState("");
  const [formDescription, setFormDescription] = useState("");

  const isAdmin = currentUser && currentUser.role === "Admin";

  const loadAdminData = async () => {
    if (!isAdmin) return;
    try {
      const [carsRes, bookingsRes] = await Promise.all([
        API.get("/cars"),
        API.get("/bookings")
      ]);
      
      const loadedCars = carsRes.data;
      const loadedBookings = bookingsRes.data;

      setCars(loadedCars);
      setBookings(loadedBookings);

      // Calculations
      const today = new Date().toISOString().split("T")[0];
      const todayTime = new Date(today + "T00:00:00").getTime();

      // 1. Total Earnings
      const totalEarnings = loadedBookings
        .filter(b => b.paymentStatus === "Paid" && b.status !== "Cancelled")
        .reduce((sum, b) => sum + b.totalPrice, 0);

      // 2. Active Rentals
      const activeRentals = loadedBookings.filter(b => {
        if (b.status === "Cancelled") return false;
        const start = new Date(b.startDate + "T00:00:00").getTime();
        const end = new Date(b.endDate + "T23:59:59").getTime();
        return todayTime >= start && todayTime <= end;
      });

      // 3. Availability Rate
      const rentedCarIds = new Set(activeRentals.map(b => b.carId));
      const availableCarsCount = loadedCars.filter(c => !rentedCarIds.has(c._id)).length;
      const availabilityRate = loadedCars.length > 0 ? Math.round((availableCarsCount / loadedCars.length) * 100) : 100;

      setStats({
        totalEarnings,
        activeRentals: activeRentals.length,
        totalFleet: loadedCars.length,
        availabilityRate
      });

    } catch (err) {
      console.error("Failed to load admin data:", err);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [currentUser]);

  // Open Form Modal for Creating/Editing
  const handleOpenCarForm = (car = null) => {
    setEditingCar(car);
    if (car) {
      setFormBrand(car.brand);
      setFormModel(car.model);
      setFormYear(car.year);
      setFormCategory(car.category);
      setFormPrice(car.price);
      setFormFuel(car.fuel);
      setFormTransmission(car.transmission);
      setFormSeats(car.seats);
      setFormImage(car.image);
      setFormDescription(car.description || "");
    } else {
      setFormBrand("");
      setFormModel("");
      setFormYear("2024");
      setFormCategory("SUV");
      setFormPrice("");
      setFormFuel("Petrol");
      setFormTransmission("Automatic");
      setFormSeats("5");
      setFormImage("");
      setFormDescription("");
    }
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const carData = {
      brand: formBrand.trim(),
      model: formModel.trim(),
      year: parseInt(formYear),
      category: formCategory,
      price: parseFloat(formPrice),
      fuel: formFuel,
      transmission: formTransmission,
      seats: parseInt(formSeats),
      image: formImage.trim(),
      description: formDescription.trim()
    };

    try {
      if (editingCar) {
        await API.put(`/cars/${editingCar._id}`, carData);
      } else {
        await API.post("/cars", carData);
      }
      setIsFormModalOpen(false);
      loadAdminData();
    } catch (err) {
      console.error("Save vehicle error:", err);
      alert("Error saving vehicle records.");
    }
  };

  const handleDeleteCar = async (id) => {
    if (!confirm("Are you sure you want to delete this vehicle from the fleet registry?")) return;
    try {
      await API.delete(`/cars/${id}`);
      loadAdminData();
    } catch (err) {
      console.error("Delete vehicle error:", err);
      alert("Failed to delete vehicle registry.");
    }
  };

  // Booking actions
  const handleUpdateBookingStatus = async (id, status, paymentStatus = null) => {
    if (status === "Cancelled" && !confirm("Confirm cancellation of booking?")) return;
    try {
      const payload = {};
      if (status) payload.status = status;
      if (paymentStatus) payload.paymentStatus = paymentStatus;

      await API.put(`/bookings/${id}/status`, payload);
      loadAdminData();
    } catch (err) {
      console.error("Failed to update booking status:", err);
    }
  };

  // Date helper display
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  // Guard: Unauthorized Access Screen
  if (!isAdmin) {
    return (
      <section id="admin-view" className="app-view active">
        <div className="access-denied-container" id="admin-unauthorized-content">
          <div className="access-denied-card">
            <div className="access-denied-icon">
              <ShieldAlert size={40} />
            </div>
            <h2>Access Denied</h2>
            <p>This section is restricted to administrators only. Please sign in with an administrator account to access the control panel.</p>
            <div className="access-denied-actions">
              <button className="btn btn-primary" onClick={onOpenAuth}>
                <LogIn size={16} /> Sign In as Admin
              </button>
              <button className="btn btn-secondary" onClick={onNavigateHome}>
                <Home size={16} /> Back to Catalog
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Filter Bookings and Cars
  const filteredBookings = bookings.filter(b => 
    b.bookingId.toLowerCase().includes(bookingsSearch.toLowerCase()) ||
    b.userEmail.toLowerCase().includes(bookingsSearch.toLowerCase()) ||
    b.carName.toLowerCase().includes(bookingsSearch.toLowerCase())
  ).sort((a, b) => new Date(b.createdAt || b.startDate).getTime() - new Date(a.createdAt || a.startDate).getTime());

  const filteredInventory = cars.filter(c => 
    c.brand.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    c.model.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    c.category.toLowerCase().includes(inventorySearch.toLowerCase())
  );

  return (
    <section id="admin-view" className="app-view active">
      <div id="admin-authorized-content" style={{ width: "100%" }}>
        <div className="view-header flex-header">
          <div>
            <h2 className="view-title">Admin Dashboard</h2>
            <p className="view-description">Control system statistics, manage reservations, and configure fleet inventory.</p>
          </div>
          <div className="header-actions">
            <button className="btn btn-primary" onClick={() => handleOpenCarForm(null)}>
              <PlusCircle size={16} style={{ display: "inline", marginRight: 6, verticalAlign: "middle" }} /> Add New Vehicle
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="admin-stats-grid">
          <div className="stat-card">
            <div className="stat-icon-wrapper wallet"><Banknote size={20} /></div>
            <div className="stat-info">
              <span className="stat-label">Total Earnings</span>
              <h3 className="stat-value">${stats.totalEarnings.toLocaleString()}</h3>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper calendar"><CalendarRange size={20} /></div>
            <div className="stat-info">
              <span className="stat-label">Active Rentals</span>
              <h3 className="stat-value">{stats.activeRentals}</h3>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper car"><CarFront size={20} /></div>
            <div className="stat-info">
              <span className="stat-label">Total Fleet</span>
              <h3 className="stat-value">{stats.totalFleet}</h3>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon-wrapper rate"><Percent size={20} /></div>
            <div className="stat-info">
              <span className="stat-label">Availability Rate</span>
              <h3 className="stat-value">{stats.availabilityRate}%</h3>
            </div>
          </div>
        </div>

        {/* Management Tabs */}
        <div className="admin-tabs-section">
          <div className="tabs-header">
            <button
              className={`tab-btn ${activeTab === "tab-bookings" ? "active" : ""}`}
              onClick={() => setActiveTab("tab-bookings")}
              style={{ display: "flex", alignItems: "center" }}
            >
              <ListOrdered size={16} style={{ marginRight: 6 }} /> Bookings Manager
            </button>
            <button
              className={`tab-btn ${activeTab === "tab-inventory" ? "active" : ""}`}
              onClick={() => setActiveTab("tab-inventory")}
              style={{ display: "flex", alignItems: "center" }}
            >
              <Settings2 size={16} style={{ marginRight: 6 }} /> Inventory Manager
            </button>
          </div>

          {/* Sub-view 1: Bookings Management */}
          {activeTab === "tab-bookings" && (
            <div className="tab-content active">
              <div className="table-card">
                <div className="table-header-row">
                  <h3>All Reservation Records</h3>
                  <div className="table-search">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Search by customer email or vehicle..."
                      value={bookingsSearch}
                      onChange={(e) => setBookingsSearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Vehicle</th>
                        <th>Dates</th>
                        <th>Total</th>
                        <th>Payment</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.length === 0 ? (
                        <tr>
                          <td colSpan="8" style={{ textAlign: "center", color: "var(--text-secondary)", padding: 32 }}>
                            No booking logs found.
                          </td>
                        </tr>
                      ) : (
                        filteredBookings.map((booking) => {
                          const isPending = booking.status === "Pending";
                          const isCancelable = booking.status !== "Cancelled" && booking.status !== "Completed";
                          const isUnpaid = booking.paymentStatus === "Unpaid" && booking.status !== "Cancelled";

                          return (
                            <tr key={booking._id}>
                              <td><strong>{booking.bookingId}</strong></td>
                              <td>
                                <div style={{ display: "flex", flexDirection: "column" }}>
                                  <strong>{booking.userName}</strong>
                                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{booking.userEmail}</span>
                                </div>
                              </td>
                              <td>{booking.carName}</td>
                              <td>
                                <span style={{ fontSize: "0.85rem" }}>
                                  {formatDateDisplay(booking.startDate)} to {formatDateDisplay(booking.endDate)}
                                </span>
                                <br />
                                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{booking.totalDays} Days</span>
                              </td>
                              <td><strong>${booking.totalPrice}</strong></td>
                              <td><span className={`badge badge-${booking.paymentStatus.toLowerCase()}`}>{booking.paymentStatus}</span></td>
                              <td><span className={`badge badge-${booking.status.toLowerCase()}`}>{booking.status}</span></td>
                              <td>
                                <div style={{ display: "flex", gap: 4 }}>
                                  {isPending && (
                                    <button
                                      className="btn btn-secondary btn-sm admin-action-btn confirm"
                                      onClick={() => handleUpdateBookingStatus(booking._id, "Confirmed")}
                                      title="Confirm Booking"
                                    >
                                      <Check size={14} style={{ color: "var(--success)" }} />
                                    </button>
                                  )}
                                  {isCancelable && (
                                    <button
                                      className="btn btn-secondary btn-sm admin-action-btn cancel"
                                      onClick={() => handleUpdateBookingStatus(booking._id, "Cancelled")}
                                      title="Cancel Booking"
                                    >
                                      <X size={14} style={{ color: "var(--danger)" }} />
                                    </button>
                                  )}
                                  {isUnpaid && (
                                    <button
                                      className="btn btn-secondary btn-sm admin-action-btn pay"
                                      onClick={() => handleUpdateBookingStatus(booking._id, null, "Paid")}
                                      title="Mark Paid"
                                    >
                                      <DollarSign size={14} style={{ color: "var(--info)" }} />
                                    </button>
                                  )}
                                  {!isPending && !isCancelable && !isUnpaid && (
                                    <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>None</span>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Sub-view 2: Inventory Management */}
          {activeTab === "tab-inventory" && (
            <div className="tab-content active">
              <div className="table-card">
                <div className="table-header-row">
                  <h3>Fleet Registry</h3>
                  <div className="table-search">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Search by brand or model..."
                      value={inventorySearch}
                      onChange={(e) => setInventorySearch(e.target.value)}
                    />
                  </div>
                </div>
                <div className="table-responsive">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Vehicle</th>
                        <th>Year</th>
                        <th>Category</th>
                        <th>Rate/Day</th>
                        <th>Specs</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInventory.length === 0 ? (
                        <tr>
                          <td colSpan="7" style={{ textAlign: "center", color: "var(--text-secondary)", padding: 32 }}>
                            No vehicles in fleet.
                          </td>
                        </tr>
                      ) : (
                        filteredInventory.map((car) => (
                          <tr key={car._id}>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                <img
                                  src={car.image}
                                  alt={car.brand}
                                  style={{ width: 50, height: 38, borderRadius: 4, objectFit: "cover", border: "1px solid var(--border-color)" }}
                                />
                                <div>
                                  <strong>{car.brand}</strong>
                                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{car.model}</div>
                                </div>
                              </div>
                            </td>
                            <td>{car.year}</td>
                            <td>
                              <span className="badge" style={{ backgroundColor: "var(--bg-tertiary)", color: "var(--text-primary)", border: "1px solid var(--border-color)" }}>
                                {car.category}
                              </span>
                            </td>
                            <td><strong>${car.price}</strong></td>
                            <td>
                              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Fuel:</span> <strong>{car.fuel}</strong><br />
                              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Gear:</span> <strong>{car.transmission}</strong>
                            </td>
                            <td>
                              <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#fbbf24", fontWeight: 700 }}>
                                <Star size={12} fill="#fbbf24" style={{ display: "inline", verticalAlign: "middle" }} /> {car.rating ? car.rating.toFixed(1) : "5.0"}
                              </div>
                            </td>
                            <td>
                              <div style={{ display: "flex", gap: 4 }}>
                                <button
                                  className="btn btn-secondary btn-sm"
                                  onClick={() => handleOpenCarForm(car)}
                                  title="Edit Vehicle Details"
                                >
                                  <Edit3 size={14} />
                                </button>
                                <button
                                  className="btn btn-secondary btn-sm"
                                  onClick={() => handleDeleteCar(car._id)}
                                  title="Delete Vehicle"
                                >
                                  <Trash2 size={14} style={{ color: "var(--danger)" }} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Editor Modal: Add / Edit Car Inventory */}
      {isFormModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container form-modal-container">
            <button className="modal-close" onClick={() => setIsFormModalOpen(false)}>
              <X size={20} />
            </button>
            <h2>{editingCar ? "Modify Vehicle Details" : "Register New Vehicle"}</h2>
            <p className="section-subtitle">
              {editingCar ? `Updating registry record for the ${editingCar.brand} ${editingCar.model}.` : "Register a premium vehicle to the RideRent fleet registry."}
            </p>

            <form onSubmit={handleFormSubmit} className="modal-form">
              <div className="form-row" style={{ display: "flex", gap: 12 }}>
                <div className="form-group col-6" style={{ flex: 1 }}>
                  <label className="required-field">Brand</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Porsche"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group col-6" style={{ flex: 1 }}>
                  <label className="required-field">Model</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="911 GT3"
                    value={formModel}
                    onChange={(e) => setFormModel(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row" style={{ display: "flex", gap: 12 }}>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Year</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="2024"
                    min="2000"
                    max="2028"
                    value={formYear}
                    onChange={(e) => setFormYear(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Category</label>
                  <select
                    className="form-select"
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    required
                  >
                    <option value="SUV">SUV</option>
                    <option value="Sedan">Sedan</option>
                    <option value="Coupe">Coupe</option>
                    <option value="EV">EV</option>
                  </select>
                </div>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Price / Day ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="150"
                    min="10"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row" style={{ display: "flex", gap: 12 }}>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Fuel / Power</label>
                  <select
                    className="form-select"
                    value={formFuel}
                    onChange={(e) => setFormFuel(e.target.value)}
                    required
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Transmission</label>
                  <select
                    className="form-select"
                    value={formTransmission}
                    onChange={(e) => setFormTransmission(e.target.value)}
                    required
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="form-group col-4" style={{ flex: 1 }}>
                  <label className="required-field">Seats</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="5"
                    min="1"
                    max="10"
                    value={formSeats}
                    onChange={(e) => setFormSeats(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="required-field">Image URL</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="https://images.unsplash.com/..."
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Vehicle Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Enter details..."
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                />
              </div>

              <div className="form-row modal-form-buttons" style={{ display: "flex", gap: 12, marginTop: 16 }}>
                <button type="button" className="btn btn-secondary col-6" style={{ flex: 1 }} onClick={() => setIsFormModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary col-6" style={{ flex: 1 }}>
                  Save Vehicle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
