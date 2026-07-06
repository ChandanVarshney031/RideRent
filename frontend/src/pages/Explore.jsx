import React, { useState, useEffect } from "react";
import API from "../services/api";
import { Search, SlidersHorizontal, ArrowUpDown, Info, Star, Fuel, Gauge, Users, ArrowRight, CalendarDays, CalendarCheck } from "lucide-react";

export default function Explore({ bookingDates, setBookingDates, onOpenDetail }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [searchText, setSearchText] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(450);
  const [fuelType, setFuelType] = useState("all");
  const [transmission, setTransmission] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");

  // Date picker states
  const [startDate, setStartDate] = useState(bookingDates.start || "");
  const [endDate, setEndDate] = useState(bookingDates.end || "");
  const [carBookings, setCarBookings] = useState({}); // Maps carId -> array of bookings

  const loadCarsAndBookings = async () => {
    try {
      setLoading(true);
      const carsRes = await API.get("/cars");
      setCars(carsRes.data);

      // Fetch all bookings for all cars to perform client-side availability check
      const bookingsPromises = carsRes.data.map(async (car) => {
        try {
          const res = await API.get(`/bookings/car/${car._id}`);
          return { carId: car._id, bookings: res.data };
        } catch {
          return { carId: car._id, bookings: [] };
        }
      });
      const resolvedBookings = await Promise.all(bookingsPromises);
      const bookingsMap = {};
      resolvedBookings.forEach((item) => {
        bookingsMap[item.carId] = item.bookings;
      });
      setCarBookings(bookingsMap);
    } catch (err) {
      console.error("Failed to load catalog data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCarsAndBookings();
  }, []);

  const handleResetFilters = () => {
    setSearchText("");
    setActiveCategory("all");
    setMaxPrice(450);
    setFuelType("all");
    setTransmission("all");
    setSortBy("recommended");
    setStartDate("");
    setEndDate("");
    setBookingDates({ start: "", end: "" });
  };

  const handleGlobalAvailability = () => {
    if (!startDate || !endDate) {
      alert("Please select both Pickup and Return dates to filter availability.");
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      alert("Return date cannot be before pickup date!");
      return;
    }
    setBookingDates({ start: startDate, end: endDate });
  };

  // Availability check
  const isCarAvailable = (carId) => {
    if (!bookingDates.start || !bookingDates.end) return true;
    const startReq = new Date(bookingDates.start + "T00:00:00").getTime();
    const endReq = new Date(bookingDates.end + "T23:59:59").getTime();

    const bookings = carBookings[carId] || [];
    return !bookings.some(booking => {
      const bStart = new Date(booking.startDate + "T00:00:00").getTime();
      const bEnd = new Date(booking.endDate + "T23:59:59").getTime();
      return startReq <= bEnd && endReq >= bStart;
    });
  };

  // Filter & Sort Logic
  const filteredCars = cars.filter((car) => {
    const matchesText =
      car.brand.toLowerCase().includes(searchText.toLowerCase()) ||
      car.model.toLowerCase().includes(searchText.toLowerCase()) ||
      car.description?.toLowerCase().includes(searchText.toLowerCase());

    const matchesCategory = activeCategory === "all" || car.category === activeCategory;
    const matchesPrice = car.price <= maxPrice;
    const matchesFuel = fuelType === "all" || car.fuel === fuelType;
    const matchesTransmission = transmission === "all" || car.transmission === transmission;
    const matchesAvailability = isCarAvailable(car._id);

    return matchesText && matchesCategory && matchesPrice && matchesFuel && matchesTransmission && matchesAvailability;
  });

  if (sortBy === "price-low") {
    filteredCars.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredCars.sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredCars.sort((a, b) => b.rating - a.rating);
  }

  const todayStr = new Date().toISOString().split("T")[0];

  return (
    <section id="explore-view" className="app-view active">
      {/* Hero Banner */}
      <div className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">Premium Rental Service</span>
          <h1 className="hero-title">Rent the Ride of Your Dreams</h1>
          <p className="hero-subtitle">Discover curated luxury, performance, and electric cars. Transparent pricing, instant availability, and seamless checkout.</p>
          
          <div className="hero-search-card">
            <div className="search-field">
              <label><CalendarDays size={14} style={{ marginRight: 6, display: "inline", verticalAlign: "middle" }} /> Pickup Date</label>
              <input
                type="date"
                min={todayStr}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="search-field">
              <label><CalendarCheck size={14} style={{ marginRight: 6, display: "inline", verticalAlign: "middle" }} /> Return Date</label>
              <input
                type="date"
                min={startDate || todayStr}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <button className="btn btn-primary btn-search" onClick={handleGlobalAvailability}>
              Check Global Availability
            </button>
          </div>
        </div>
        <div className="hero-glow"></div>
      </div>

      {/* Filters & Catalog Section */}
      <div className="catalog-section">
        <aside className="catalog-sidebar">
          <div className="sidebar-header">
            <h3><SlidersHorizontal size={18} style={{ marginRight: 6, display: "inline", verticalAlign: "middle" }} /> Filters</h3>
            <button className="btn-clear-filters" onClick={handleResetFilters}>Reset All</button>
          </div>

          <div className="filter-group">
            <label>Search Cars</label>
            <div className="search-wrapper">
              <Search size={16} />
              <input
                type="text"
                placeholder="Brand, model, specs..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Category</label>
            <div className="category-pills" id="category-filter-pills">
              {["all", "EV", "SUV", "Coupe", "Sedan"].map((cat) => (
                <button
                  key={cat}
                  className={`pill ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat === "all" ? "All" : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label>Max Price / Day (${maxPrice})</label>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={maxPrice}
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              className="range-slider"
            />
            <div className="range-labels">
              <span>$50</span>
              <span>$500</span>
            </div>
          </div>

          <div className="filter-group">
            <label>Fuel / Power Source</label>
            <select
              className="form-select"
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
            >
              <option value="all">All Power Types</option>
              <option value="Electric">Electric</option>
              <option value="Petrol">Petrol</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Transmission</label>
            <select
              className="form-select"
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
            >
              <option value="all">All Transmissions</option>
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
            </select>
          </div>
        </aside>

        <div className="catalog-main">
          <div className="catalog-toolbar">
            <div className="results-count">
              Found {filteredCars.length} premium vehicles
            </div>
            <div className="sort-selector">
              <label><ArrowUpDown size={14} style={{ marginRight: 6, display: "inline", verticalAlign: "middle" }} /> Sort by</label>
              <select
                className="form-select select-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Car Catalog Grid */}
          <div className="car-grid">
            {loading ? (
              <div className="empty-state-card col-span-full" style={{ gridColumn: "1 / -1", padding: 48, textAlign: "center" }}>
                <div className="pulse-loader" style={{ margin: "0 auto 16px auto" }}></div>
                <h3>Loading Premium Fleet...</h3>
              </div>
            ) : filteredCars.length === 0 ? (
              <div className="empty-state-card col-span-full" style={{ gridColumn: "1 / -1", padding: 48, textAlign: "center", color: "var(--text-secondary)" }}>
                <Info size={48} style={{ marginBottom: 16, color: "var(--accent-primary)", display: "inline-block" }} />
                <h3>No cars found matching filters</h3>
                <p>Try refining your filters, expanding your price range, or searching for other dates.</p>
              </div>
            ) : (
              filteredCars.map((car) => {
                const datesSelected = bookingDates.start && bookingDates.end;
                return (
                  <div key={car._id} className="car-card">
                    <div className="car-image-container">
                      <img src={car.image} alt={`${car.brand} ${car.model}`} loading="lazy" />
                      <span className="car-badge">{car.category}</span>
                      <span className="car-rating-badge">
                        <Star size={12} fill="#fbbf24" color="#fbbf24" style={{ display: "inline", marginRight: 4, verticalAlign: "middle" }} />
                        {car.rating ? car.rating.toFixed(1) : "5.0"}
                      </span>
                      {datesSelected && (
                        <span className="badge badge-confirmed" style={{ position: "absolute", bottom: 12, right: 12 }}>
                          Available
                        </span>
                      )}
                    </div>
                    <div className="car-card-body">
                      <div className="car-card-header">
                        <span className="car-brand">{car.brand}</span>
                        <h3 className="car-title">{car.model}</h3>
                      </div>
                      <div className="car-specs-strip">
                        <div className="spec-item">
                          <Fuel size={14} />
                          <span>{car.fuel}</span>
                        </div>
                        <div className="spec-item">
                          <Gauge size={14} />
                          <span>{car.transmission}</span>
                        </div>
                        <div className="spec-item">
                          <Users size={14} />
                          <span>{car.seats} Seats</span>
                        </div>
                      </div>
                      <div className="car-card-footer">
                        <div className="car-price-unit">
                          <strong>${car.price}</strong> / day
                        </div>
                        <button
                          className="btn btn-primary btn-sm btn-view-details"
                          onClick={() => onOpenDetail(car)}
                        >
                          View Details <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
