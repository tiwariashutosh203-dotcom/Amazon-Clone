// User Authentication Management
export const users = JSON.parse(localStorage.getItem('users')) || [];

// Function to register a new user
export function registerUser(fullName, email, password, phone) {
  // Check if user already exists
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    return { success: false, message: 'Email already registered' };
  }

  // Create new user object
  const newUser = {
    id: Date.now().toString(),
    fullName,
    email,
    password, // Note: In production, use bcrypt for hashing
    phone,
    createdAt: new Date().toISOString()
  };

  // Add user to array
  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  return { success: true, message: 'Account created successfully', user: newUser };
}

// Function to login user
export function loginUser(email, password) {
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }

  // Store logged-in user in sessionStorage
  localStorage.setItem('currentUser', JSON.stringify(user));
  
  return { success: true, message: 'Login successful', user };
}

// Function to logout user
export function logoutUser() {
  localStorage.removeItem('currentUser');
}

// Function to get current logged-in user
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser')) || null;
}

// Function to check if user is logged in
export function isUserLoggedIn() {
  return getCurrentUser() !== null;
}
