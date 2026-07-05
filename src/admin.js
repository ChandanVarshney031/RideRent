import { getCars, getBookings } from "./storage.js";

export function getAdminDashboardStats() {
  const cars = getCars();
  const bookings = getBookings();
  const today = new Date().toISOString().split("T")[0];
  const todayTime = new Date(today + "T00:00:00").getTime();

  // 1. Total Earnings
  const totalEarnings = bookings
    .filter(b => b.paymentStatus === "Paid" && b.status !== "Cancelled")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  // 2. Total Bookings
  const totalBookingsCount = bookings.length;

  // 3. Active Rentals (today falls inside the booking date range, and booking is active)
  const activeRentals = bookings.filter(b => {
    if (b.status === "Cancelled") return false;
    const start = new Date(b.startDate + "T00:00:00").getTime();
    const end = new Date(b.endDate + "T23:59:59").getTime();
    return todayTime >= start && todayTime <= end;
  });

  const activeRentalsCount = activeRentals.length;

  // 4. Fleet Size
  const fleetSize = cars.length;

  // 5. Fleet Availability Rate
  const rentedCarIds = new Set(activeRentals.map(b => b.carId));
  const availableCarsCount = cars.filter(c => !rentedCarIds.has(c.id)).length;
  const availabilityRate = fleetSize > 0 ? Math.round((availableCarsCount / fleetSize) * 100) : 100;

  // 6. Category Performance
  const categoryStats = {};
  bookings.forEach(b => {
    if (b.status === "Cancelled") return;
    const car = cars.find(c => c.id === b.carId);
    const category = car ? car.category : "Unknown";
    
    if (!categoryStats[category]) {
      categoryStats[category] = { count: 0, revenue: 0 };
    }
    categoryStats[category].count += 1;
    if (b.paymentStatus === "Paid") {
      categoryStats[category].revenue += b.totalPrice;
    }
  });

  // Convert categories object to chart-ready format or simple array
  const categoriesList = Object.keys(categoryStats).map(cat => ({
    name: cat,
    count: categoryStats[cat].count,
    revenue: categoryStats[cat].revenue
  }));

  // 7. Recent Bookings (sorted by creation date)
  const recentBookings = [...bookings]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return {
    totalEarnings,
    totalBookingsCount,
    activeRentalsCount,
    fleetSize,
    availabilityRate,
    availableCarsCount,
    categoriesList,
    recentBookings
  };
}
