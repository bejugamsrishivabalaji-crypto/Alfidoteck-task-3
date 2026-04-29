// DOM Elements
const userList = document.getElementById("userList");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const noResults = document.getElementById("noResults");
const searchInput = document.getElementById("search");
const addUserForm = document.getElementById("addUserForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const cityInput = document.getElementById("city");

// Smooth Scrolling Elements
const scrollProgress = document.querySelector(".scroll-progress");

// State
let users = [];
let nextUserId = 11; // Start from 11 since API has 10 users

// Initialize app
document.addEventListener("DOMContentLoaded", () => {
  loadUsers();
  setupEventListeners();
  setupSmoothScrolling();
});

// Setup event listeners
function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener("input", handleSearch);
  
  // Add user form
  addUserForm.addEventListener("submit", handleAddUser);
}

// Load users from localStorage or API
async function loadUsers() {
  showLoading(true);
  hideMessages();
  
  try {
    // Try to load from localStorage first
    const storedUsers = localStorage.getItem("users");
    
    if (storedUsers) {
      users = JSON.parse(storedUsers);
      displayUsers(users);
      showLoading(false);
    } else {
      // Fetch from API if no localStorage data
      await fetchUsers();
    }
  } catch (err) {
    showError("Failed to load users: " + err.message);
    showLoading(false);
  }
}

// Fetch users from API
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    
    if (!response.ok) {
      throw new Error("Failed to fetch users from API");
    }
    
    const apiUsers = await response.json();
    users = apiUsers;
    
    // Save to localStorage
    saveToLocalStorage();
    
    displayUsers(users);
    showLoading(false);
  } catch (err) {
    showError("Error fetching users: " + err.message);
    showLoading(false);
  }
}

// Display users
function displayUsers(data) {
  userList.innerHTML = "";
  
  if (data.length === 0) {
    noResults.style.display = "block";
    return;
  }
  
  noResults.style.display = "none";
  
  data.forEach(user => {
    const userCard = createUserCard(user);
    userList.appendChild(userCard);
  });
}

// Create user card element
function createUserCard(user) {
  const div = document.createElement("div");
  div.classList.add("user");
  
  // Handle both API users and custom users
  const city = user.address ? user.address.city : user.city;
  
  div.innerHTML = `
    <h3>${user.name}</h3>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>City:</strong> ${city}</p>
  `;
  
  return div;
}

// Handle search functionality
function handleSearch() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  
  if (searchTerm === "") {
    displayUsers(users);
    return;
  }
  
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm)
  );
  
  displayUsers(filteredUsers);
}

// Handle add user form submission
function handleAddUser(e) {
  e.preventDefault();
  
  // Get form values
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const city = cityInput.value.trim();
  
  // Basic validation
  if (!name || !email || !city) {
    showError("Please fill in all fields");
    return;
  }
  
  // Email validation
  if (!isValidEmail(email)) {
    showError("Please enter a valid email address");
    return;
  }
  
  // Create new user object
  const newUser = {
    id: nextUserId++,
    name: name,
    email: email,
    city: city, // Custom field for our added users
    address: {
      city: city // Keep consistent structure
    }
  };
  
  // Add to users array
  users.push(newUser);
  
  // Save to localStorage
  saveToLocalStorage();
  
  // Update UI
  displayUsers(users);
  
  // Clear form
  clearForm();
  
  // Show success message (optional)
  hideMessages();
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Clear form fields
function clearForm() {
  nameInput.value = "";
  emailInput.value = "";
  cityInput.value = "";
  nameInput.focus();
}

// Save users to localStorage
function saveToLocalStorage() {
  try {
    localStorage.setItem("users", JSON.stringify(users));
  } catch (err) {
    console.error("Failed to save to localStorage:", err);
  }
}

// UI Helper Functions
function showLoading(show) {
  loading.style.display = show ? "block" : "none";
}

function showError(message) {
  error.textContent = message;
  error.style.display = "block";
  noResults.style.display = "none";
}

function hideMessages() {
  error.style.display = "none";
  noResults.style.display = "none";
}

// Smooth Scrolling Setup
function setupSmoothScrolling() {
  // Update scroll progress indicator
  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    if (scrollProgress) {
      scrollProgress.style.height = `${scrollPercent}%`;
    }
  });

  // Smooth scroll to top functionality
  document.addEventListener("keydown", (e) => {
    // Press 'Home' key to scroll to top
    if (e.key === "Home") {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    }
    // Press 'End' key to scroll to bottom
    if (e.key === "End") {
      e.preventDefault();
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth"
      });
    }
  });

  // Add smooth scroll behavior for internal links (if any)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Parallax effect for background elements
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;
    const parallaxElements = document.querySelectorAll("body::before, body::after");
    
    if (scrolled > 0) {
      document.body.style.setProperty("--scroll-offset", `${scrolled * 0.5}px`);
    }
  });
}