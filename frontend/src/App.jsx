import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "./context/AuthContext";
import Explore from "./pages/Explore";
import Bookings from "./pages/Bookings";
import AdminPortal from "./pages/AdminPortal";
import AuthModal from "./components/AuthModal";
import CarDetailModal from "./components/CarDetailModal";
import CheckoutModal from "./components/CheckoutModal";
import AddCarModal from "./components/AddCarModal";
import { Car, Compass, Calendar, ShieldCheck, Sun, Moon, LogIn, LogOut, PlusCircle } from "lucide-react";

export default function App() {
  const { currentUser, logout, loading } = useContext(AuthContext);
  const [activeView, setActiveView] = useState("explore-view");
  const [theme, setTheme] = useState(localStorage.getItem("riderent_theme") || "dark");

  // Modals state
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAddCarOpen, setIsAddCarOpen] = useState(false);

  // Active Car & Dates State
  const [selectedCar, setSelectedCar] = useState(null);
  const [bookingDates, setBookingDates] = useState({ start: "", end: "" });
  const [checkoutPausedCar, setCheckoutPausedCar] = useState(null);
  const [listCarAfterAuth, setListCarAfterAuth] = useState(false);
  const [exploreKey, setExploreKey] = useState(0);

  // Setup theme
  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.remove("dark-theme");
    }
    localStorage.setItem("riderent_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleOpenAuth = (pausedCar = null) => {
    if (pausedCar) setCheckoutPausedCar(pausedCar);
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = () => {
    // If checkout was paused, resume it
    if (checkoutPausedCar) {
      setSelectedCar(checkoutPausedCar);
      setIsCheckoutOpen(true);
      setCheckoutPausedCar(null);
    }
    // If list car was requested, open it
    if (listCarAfterAuth) {
      setIsAddCarOpen(true);
      setListCarAfterAuth(false);
    }
  };

  const handleListYourCarClick = () => {
    if (!currentUser) {
      setListCarAfterAuth(true);
      setIsAuthOpen(true);
    } else {
      setIsAddCarOpen(true);
    }
  };

  const handleAddCarSuccess = () => {
    setExploreKey(prev => prev + 1);
    setActiveView("explore-view");
  };

  const handleOpenDetail = (car) => {
    setSelectedCar(car);
    setIsDetailOpen(true);
  };

  const handleProceedCheckout = (car) => {
    setSelectedCar(car);
    setIsCheckoutOpen(true);
  };

  const handleBookingSuccess = () => {
    setActiveView("bookings-view");
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", backgroundColor: "var(--bg-primary)" }}>
        <div className="pulse-loader"></div>
      </div>
    );
  }

  return (
    <>
      {/* Header / Navbar */}
      <header className="app-header">
        <div className="container header-container">
          <div className="logo" id="nav-logo" onClick={() => setActiveView("explore-view")} style={{ cursor: "pointer" }}>
            <Car className="logo-icon" size={24} style={{ display: "inline-block", verticalAlign: "middle" }} />
            <span className="logo-text">Ride<span>Rent</span></span>
          </div>

          <nav className="app-nav">
            <button
              className={`nav-link ${activeView === "explore-view" ? "active" : ""}`}
              onClick={() => setActiveView("explore-view")}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <Compass size={16} /> Explore Fleet
            </button>
            <button
              className={`nav-link ${activeView === "bookings-view" ? "active" : ""}`}
              onClick={() => setActiveView("bookings-view")}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <Calendar size={16} /> My Bookings
            </button>
            <button
              className="nav-link add-vehicle-btn"
              onClick={handleListYourCarClick}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <PlusCircle size={16} /> List Your Car
            </button>
            {currentUser && currentUser.role === "Admin" && (
              <button
                className={`nav-link admin-toggle-btn ${activeView === "admin-view" ? "active" : ""}`}
                onClick={() => setActiveView("admin-view")}
                style={{ display: "flex", alignItems: "center", gap: 6 }}
              >
                <ShieldCheck size={16} /> Admin Portal
              </button>
            )}
          </nav>

          <div className="header-actions">
            {/* Theme Toggle */}
            <button className="theme-toggle" id="theme-toggle-btn" title="Toggle theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun className="sun-icon" size={18} /> : <Moon className="moon-icon" size={18} />}
            </button>

            {/* Auth panel */}
            <div className="auth-header-panel">
              {!currentUser ? (
                <button className="btn btn-secondary btn-sm" onClick={() => handleOpenAuth(null)} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <LogIn size={14} /> Sign In
                </button>
              ) : (
                <div className="user-profile-badge">
                  <div className="user-avatar">{currentUser.name.charAt(0).toUpperCase()}</div>
                  <div className="user-info-text">
                    <span className="user-name">{currentUser.name}</span>
                    <span className={`role-tag ${currentUser.role.toLowerCase()}`}>{currentUser.role}</span>
                  </div>
                  <button className="btn-logout-icon" title="Sign Out" onClick={logout} style={{ display: "flex", alignItems: "center" }}>
                    <LogOut size={14} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Router */}
      <main className="app-main container">
        {activeView === "explore-view" && (
          <Explore
            key={exploreKey}
            bookingDates={bookingDates}
            setBookingDates={setBookingDates}
            onOpenDetail={handleOpenDetail}
          />
        )}
        {activeView === "bookings-view" && (
          <Bookings
            onOpenAuth={() => handleOpenAuth(null)}
          />
        )}
        {activeView === "admin-view" && (
          <AdminPortal
            onOpenAuth={() => handleOpenAuth(null)}
            onNavigateHome={() => setActiveView("explore-view")}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container footer-container">
          <p>&copy; {new Date().getFullYear()} RideRent Premium. All Rights Reserved.</p>
          <div className="footer-meta">
            <span>Local Time: <strong>{new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</strong></span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => {
          setIsAuthOpen(false);
          setCheckoutPausedCar(null);
          setListCarAfterAuth(false);
        }}
        onAuthSuccess={handleAuthSuccess}
      />

      <CarDetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
        car={selectedCar}
        bookingDates={bookingDates}
        setBookingDates={setBookingDates}
        onProceedCheckout={handleProceedCheckout}
        onOpenAuth={handleOpenAuth}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        car={selectedCar}
        bookingDates={bookingDates}
        onBookingSuccess={handleBookingSuccess}
      />

      <AddCarModal
        isOpen={isAddCarOpen}
        onClose={() => setIsAddCarOpen(false)}
        onSuccess={handleAddCarSuccess}
      />
    </>
  );
}
