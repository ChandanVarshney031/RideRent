// JWT Authentication and Role-Based User Database Manager
const USERS_KEY = "riderent_users";
const TOKEN_KEY = "riderent_token";
const SECRET_KEY_STR = "riderent-super-secret-key-987654321";

// Seed Users data
const DEFAULT_USERS = [
  {
    email: "admin@riderent.com",
    password: "admin123",
    name: "System Admin",
    role: "Admin"
  },
  {
    email: "user@riderent.com",
    password: "user123",
    name: "John Doe",
    role: "User"
  }
];

// Helper to convert array buffer to base64url string
function ab2base64url(buf) {
  const bin = String.fromCharCode.apply(null, new Uint8Array(buf));
  return btoa(bin)
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

// Helper to convert base64url string to Uint8Array
function base64url2uint8(str) {
  const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(base64);
  const buf = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    buf[i] = bin.charCodeAt(i);
  }
  return buf;
}

// Get standard text encoding key
async function getCryptoKey() {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(SECRET_KEY_STR),
    { name: "HMAC", hash: { name: "SHA-256" } },
    false,
    ["sign", "verify"]
  );
}

// Encode JSON structure to base64url
function jsonToBase64Url(obj) {
  const enc = new TextEncoder();
  const bytes = enc.encode(JSON.stringify(obj));
  return ab2base64url(bytes);
}

// Decode base64url to JSON structure
function base64UrlToJson(str) {
  const bytes = base64url2uint8(str);
  return JSON.parse(new TextDecoder().decode(bytes));
}

// Sign custom JWT token
export async function signJWT(payload) {
  const header = { alg: "HS256", typ: "JWT" };
  const encodedHeader = jsonToBase64Url(header);
  const encodedPayload = jsonToBase64Url(payload);
  
  const key = await getCryptoKey();
  const enc = new TextEncoder();
  const signatureBuffer = await crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(`${encodedHeader}.${encodedPayload}`)
  );
  
  const encodedSignature = ab2base64url(signatureBuffer);
  return `${encodedHeader}.${encodedPayload}.${encodedSignature}`;
}

// Verify custom JWT token validity
export async function verifyJWT(token) {
  if (!token) return null;
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    
    const [encodedHeader, encodedPayload, encodedSignature] = parts;
    const key = await getCryptoKey();
    const enc = new TextEncoder();
    
    const data = enc.encode(`${encodedHeader}.${encodedPayload}`);
    const signature = base64url2uint8(encodedSignature);
    
    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      signature,
      data
    );
    
    if (!isValid) return null;
    
    const payload = base64UrlToJson(encodedPayload);
    
    // Validate expiration claim (exp)
    if (payload.exp && Date.now() / 1000 > payload.exp) {
      return null;
    }
    
    return payload;
  } catch (error) {
    console.error("JWT validation error:", error);
    return null;
  }
}

// Initialize Local User Database
export function initializeUserDatabase() {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_USERS));
  }
}

// Read user database from LocalStorage
export function getUsers() {
  initializeUserDatabase();
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Save users array to LocalStorage
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Login user and issue a signed JWT
export async function loginUser(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
  
  if (!user || user.password !== password) {
    throw new Error("Invalid email or password.");
  }
  
  // Issue JWT token with 1 hour expiration
  const payload = {
    email: user.email,
    name: user.name,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + 3600, // 1 hour expiration
    iat: Math.floor(Date.now() / 1000)
  };
  
  const token = await signJWT(payload);
  localStorage.setItem(TOKEN_KEY, token);
  return { token, user: { email: user.email, name: user.name, role: user.role } };
}

// Register new user, save to database, and issue token
export async function registerUser(name, email, password) {
  const users = getUsers();
  const cleanEmail = email.trim().toLowerCase();
  
  const exists = users.some(u => u.email.toLowerCase() === cleanEmail);
  if (exists) {
    throw new Error("An account with this email already exists.");
  }
  
  const newUser = {
    email: cleanEmail,
    password,
    name: name.trim(),
    role: "User" // Default role is "User"
  };
  
  users.push(newUser);
  saveUsers(users);
  
  // Login registered user immediately
  return loginUser(cleanEmail, password);
}

// Fetch details of active logged in user from verified token
export async function getCurrentUser() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  
  const payload = await verifyJWT(token);
  if (!payload) {
    // If token is invalid or expired, clear it
    logoutUser();
    return null;
  }
  
  return {
    email: payload.email,
    name: payload.name,
    role: payload.role
  };
}

// Logout user by clearing local token
export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
}
