import React, { useState } from "react";
import { X } from "lucide-react";
import API from "../services/api";

export default function AddCarModal({ isOpen, onClose, onSuccess }) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("2024");
  const [category, setCategory] = useState("SUV");
  const [price, setPrice] = useState("");
  const [fuel, setFuel] = useState("Petrol");
  const [transmission, setTransmission] = useState("Automatic");
  const [seats, setSeats] = useState("5");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Simple validations
    if (!brand.trim() || !model.trim() || !price || !seats || !image.trim()) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    const parsedYear = parseInt(year);
    const parsedPrice = parseFloat(price);
    const parsedSeats = parseInt(seats);

    if (isNaN(parsedYear) || parsedYear < 1900 || parsedYear > new Date().getFullYear() + 4) {
      setError("Please enter a valid model year.");
      setLoading(false);
      return;
    }

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setError("Please enter a valid price greater than $0.");
      setLoading(false);
      return;
    }

    if (isNaN(parsedSeats) || parsedSeats < 1) {
      setError("Please enter a valid number of seats.");
      setLoading(false);
      return;
    }

    const carData = {
      brand: brand.trim(),
      model: model.trim(),
      year: parsedYear,
      category,
      price: parsedPrice,
      fuel,
      transmission: transmission,
      seats: parsedSeats,
      image: image.trim(),
      description: description.trim()
    };

    try {
      await API.post("/cars", carData);
      // Reset form states
      setBrand("");
      setModel("");
      setYear("2024");
      setCategory("SUV");
      setPrice("");
      setFuel("Petrol");
      setTransmission("Automatic");
      setSeats("5");
      setImage("");
      setDescription("");
      
      onSuccess();
      onClose();
    } catch (err) {
      console.error("List vehicle error:", err);
      const serverMessage = err.response?.data?.message || "Failed to list vehicle. Please try again.";
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container form-modal-container">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>
        <h2>List Your Vehicle</h2>
        <p className="section-subtitle">
          Register your vehicle to the RideRent fleet registry and start earning.
        </p>

        {error && (
          <div className="alert alert-danger" role="alert">
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-row" style={{ display: "flex", gap: 12 }}>
            <div className="form-group col-6" style={{ flex: 1 }}>
              <label className="required-field">Brand</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Porsche"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                required
              />
            </div>
            <div className="form-group col-6" style={{ flex: 1 }}>
              <label className="required-field">Model</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Taycan"
                value={model}
                onChange={(e) => setModel(e.target.value)}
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
                min="1900"
                max="2030"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
              />
            </div>
            <div className="form-group col-4" style={{ flex: 1 }}>
              <label className="required-field">Category</label>
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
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
                min="1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row" style={{ display: "flex", gap: 12 }}>
            <div className="form-group col-4" style={{ flex: 1 }}>
              <label className="required-field">Fuel / Power</label>
              <select
                className="form-select"
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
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
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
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
                max="20"
                value={seats}
                onChange={(e) => setSeats(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="required-field">Image URL</label>
            <input
              type="url"
              className="form-control"
              placeholder="e.g. https://images.unsplash.com/..."
              value={image}
              onChange={(e) => setImage(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Vehicle Description</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="Provide a detailed description of your vehicle's features..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="form-row modal-form-buttons" style={{ display: "flex", gap: 12, marginTop: 16 }}>
            <button
              type="button"
              className="btn btn-secondary col-6"
              style={{ flex: 1 }}
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary col-6"
              style={{ flex: 1 }}
              disabled={loading}
            >
              {loading ? "Listing..." : "List Vehicle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
