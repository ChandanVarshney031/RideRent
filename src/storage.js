import { INITIAL_CARS, INITIAL_BOOKINGS } from "./data.js";

const CARS_KEY = "riderent_cars";
const BOOKINGS_KEY = "riderent_bookings";

export function initializeDatabase() {
  if (!localStorage.getItem(CARS_KEY)) {
    localStorage.setItem(CARS_KEY, JSON.stringify(INITIAL_CARS));
  }
  if (!localStorage.getItem(BOOKINGS_KEY)) {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(INITIAL_BOOKINGS));
  }
}

// Cars Operations
export function getCars() {
  initializeDatabase();
  return JSON.parse(localStorage.getItem(CARS_KEY)) || [];
}

export function saveCars(cars) {
  localStorage.setItem(CARS_KEY, JSON.stringify(cars));
}

export function addCar(car) {
  const cars = getCars();
  const newCar = {
    ...car,
    id: `car-${Date.now()}`,
    rating: parseFloat(car.rating) || 5.0,
    price: parseFloat(car.price),
    seats: parseInt(car.seats) || 5,
    year: parseInt(car.year) || 2024
  };
  cars.push(newCar);
  saveCars(cars);
  return newCar;
}

export function updateCar(updatedCar) {
  const cars = getCars();
  const index = cars.findIndex(c => c.id === updatedCar.id);
  if (index !== -1) {
    cars[index] = {
      ...cars[index],
      ...updatedCar,
      price: parseFloat(updatedCar.price),
      seats: parseInt(updatedCar.seats) || 5,
      year: parseInt(updatedCar.year) || 2024
    };
    saveCars(cars);
    return true;
  }
  return false;
}

export function deleteCar(carId) {
  const cars = getCars();
  const filtered = cars.filter(c => c.id !== carId);
  saveCars(filtered);
  // Optional: cascade cancel bookings for this car, or handle orphaned bookings gracefully.
}

// Bookings Operations
export function getBookings() {
  initializeDatabase();
  return JSON.parse(localStorage.getItem(BOOKINGS_KEY)) || [];
}

export function saveBookings(bookings) {
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

export function addBooking(booking) {
  const bookings = getBookings();
  const newBooking = {
    ...booking,
    id: `booking-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  saveBookings(bookings);
  return newBooking;
}

export function updateBookingStatus(bookingId, status) {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === bookingId);
  if (index !== -1) {
    bookings[index].status = status;
    saveBookings(bookings);
    return true;
  }
  return false;
}

export function updateBookingPaymentStatus(bookingId, paymentStatus) {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === bookingId);
  if (index !== -1) {
    bookings[index].paymentStatus = paymentStatus;
    saveBookings(bookings);
    return true;
  }
  return false;
}

// Availability Check
export function isCarAvailable(carId, startDateStr, endDateStr, excludeBookingId = null) {
  if (!startDateStr || !endDateStr) return false;
  
  const startReq = new Date(startDateStr + "T00:00:00").getTime();
  const endReq = new Date(endDateStr + "T23:59:59").getTime();
  
  if (startReq > endReq) return false;
  
  const bookings = getBookings();
  
  // Filter for active bookings of this car
  const activeBookings = bookings.filter(b => 
    b.carId === carId && 
    b.status !== "Cancelled" && 
    b.id !== excludeBookingId
  );
  
  for (const booking of activeBookings) {
    const bookingStart = new Date(booking.startDate + "T00:00:00").getTime();
    const bookingEnd = new Date(booking.endDate + "T23:59:59").getTime();
    
    // Check for overlap: (StartA <= EndB) and (EndA >= StartB)
    if (startReq <= bookingEnd && endReq >= bookingStart) {
      return false; // Collision found
    }
  }
  
  return true;
}

// Get unavailable dates for a specific car to display on a calendar picker if needed
export function getCarBookedDates(carId) {
  const bookings = getBookings();
  const activeBookings = bookings.filter(b => b.carId === carId && b.status !== "Cancelled");
  
  const dates = [];
  activeBookings.forEach(booking => {
    let current = new Date(booking.startDate + "T00:00:00");
    const end = new Date(booking.endDate + "T23:59:59");
    while (current <= end) {
      dates.push(current.toISOString().split('T')[0]);
      current.setDate(current.getDate() + 1);
    }
  });
  return dates;
}
