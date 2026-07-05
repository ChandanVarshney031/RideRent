export const INITIAL_CARS = [
  {
    id: "car-1",
    brand: "Tesla",
    model: "Model S Plaid",
    year: 2024,
    category: "EV",
    price: 150,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80",
    description: "Experience the pinnacle of electric performance. The Tesla Model S Plaid features tri-motor all-wheel drive, delivering 1,020 horsepower and a 0-60 mph time of under 2 seconds, all while seating five comfortably.",
    featured: true
  },
  {
    id: "car-2",
    brand: "Porsche",
    model: "911 GT3 RS",
    year: 2023,
    category: "Coupe",
    price: 390,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 2,
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80",
    description: "Track-bred and street-legal. The Porsche 911 GT3 RS is designed for maximum aerodynamics and handling, featuring a high-revving 4.0-liter naturally aspirated boxer engine that produces an unforgettable sound.",
    featured: true
  },
  {
    id: "car-3",
    brand: "BMW",
    model: "M4 Competition",
    year: 2024,
    category: "Coupe",
    price: 190,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 4,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
    description: "A luxury sport coupe that refuses to compromise. The BMW M4 Competition combines aggressive styling, standard rear-wheel drive (or xDrive), and a high-performance twin-turbo inline-six engine.",
    featured: true
  },
  {
    id: "car-4",
    brand: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    category: "EV",
    price: 180,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=800&q=80",
    description: "Electrifying performance meets progressive luxury. Audi's flagship EV grand tourer offers impressive electric driving dynamics, standard quattro all-wheel drive, and a breathtaking digital cockpit.",
    featured: true
  },
  {
    id: "car-5",
    brand: "Mercedes-Benz",
    model: "G-Class G63 AMG",
    year: 2023,
    category: "SUV",
    price: 320,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1520050206274-a1ae446cb3cc?auto=format&fit=crop&w=800&q=80",
    description: "An off-road icon reimagined with high-performance AMG power. The G63 features a twin-turbo V8 engine, triple locking differentials, and a hand-crafted luxurious interior suited for any environment.",
    featured: false
  },
  {
    id: "car-6",
    brand: "Hyundai",
    model: "Ioniq 5 N",
    year: 2024,
    category: "EV",
    price: 110,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1669062391629-9e8a3424d547?auto=format&fit=crop&w=800&q=80",
    description: "The retro-modern electric crossover tuned for track-day fun. With dual-motor AWD pushing 601 horsepower, standard drift mode, and virtual dual-clutch transmission shifts, it redefines EV driving engagement.",
    featured: false
  },
  {
    id: "car-7",
    brand: "Ford",
    model: "Mustang Mach-E GT",
    year: 2023,
    category: "SUV",
    price: 115,
    fuel: "Electric",
    transmission: "Automatic",
    seats: 5,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
    description: "Combine electric convenience with muscle car DNA. The Mustang Mach-E GT offers rapid acceleration, a tech-focused vertical screen layout, and standard electronic all-wheel drive.",
    featured: false
  },
  {
    id: "car-8",
    brand: "Chevrolet",
    model: "Corvette C8 Stingray",
    year: 2023,
    category: "Coupe",
    price: 240,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 2,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80",
    description: "A mid-engine American masterpiece. The Corvette C8 pairs exotic supercar looks with a robust 6.2-liter naturally aspirated LT2 V8 engine, delivering exhilarating track speeds and everyday comfort.",
    featured: false
  }
];

export const INITIAL_BOOKINGS = [
  {
    id: "booking-101",
    carId: "car-1",
    carName: "Tesla Model S Plaid",
    userEmail: "alex.smith@example.com",
    startDate: "2026-07-01",
    endDate: "2026-07-04",
    totalDays: 3,
    totalPrice: 450,
    status: "Completed",
    paymentStatus: "Paid",
    paymentMethod: "Credit Card",
    createdAt: "2026-06-25T14:32:00Z"
  },
  {
    id: "booking-102",
    carId: "car-3",
    carName: "BMW M4 Competition",
    userEmail: "sarah.jones@example.com",
    startDate: "2026-07-06",
    endDate: "2026-07-09",
    totalDays: 3,
    totalPrice: 570,
    status: "Confirmed",
    paymentStatus: "Paid",
    paymentMethod: "PayPal",
    createdAt: "2026-07-02T10:15:00Z"
  },
  {
    id: "booking-103",
    carId: "car-5",
    carName: "Mercedes-Benz G-Class G63 AMG",
    userEmail: "michael.b@example.com",
    startDate: "2026-07-15",
    endDate: "2026-07-17",
    totalDays: 2,
    totalPrice: 640,
    status: "Pending",
    paymentStatus: "Unpaid",
    paymentMethod: "Credit Card",
    createdAt: "2026-07-04T09:00:00Z"
  }
];

export const INITIAL_REVIEWS = [
  {
    id: "rev-1",
    carId: "car-1",
    userName: "John Doe",
    rating: 5,
    comment: "Absolutely mind-blowing acceleration! Extremely clean and advanced interior. Seating comfort is amazing.",
    date: "2026-06-28T10:00:00Z"
  },
  {
    id: "rev-2",
    carId: "car-1",
    userName: "Alice Cooper",
    rating: 4,
    comment: "Incredible tech and speed. Range was solid, but Autopilot takes some getting used to.",
    date: "2026-07-02T15:30:00Z"
  },
  {
    id: "rev-3",
    carId: "car-2",
    userName: "Michael S.",
    rating: 5,
    comment: "The GT3 RS is a masterpiece of engineering. Unbelievable downforce and handling on mountain passes.",
    date: "2026-06-30T18:45:00Z"
  },
  {
    id: "rev-4",
    carId: "car-3",
    userName: "Robert D.",
    rating: 5,
    comment: "Stunning coupe, aggressive performance. The inline-6 engine sound is pure luxury.",
    date: "2026-07-03T12:00:00Z"
  },
  {
    id: "rev-5",
    carId: "car-3",
    userName: "Sarah C.",
    rating: 4,
    comment: "Great suspension and response. Inside cabin noise is a bit high, but that's expected of a sport model.",
    date: "2026-07-04T09:15:00Z"
  }
];

