// JavaScript Logic - Library Management System

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// Firebase configuration and initialization
const firebaseConfig = {
  apiKey: "AIzaSyD_LFByNoOtOKBs1Qd_Aev15hG2iu5nJFQ",
  authDomain: "library-management-f7e90.firebaseapp.com",
  projectId: "library-management-f7e90",
  storageBucket: "library-management-f7e90.firebasestorage.app",
  messagingSenderId: "922763712400",
  appId: "1:922763712400:web:ae07b4cd74b4df25190515",
  measurementId: "G-6Y9MEG65GP"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

async function syncUsersFromFirebase() {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    const firebaseUsers = snapshot.docs.map((userDoc) => userDoc.data());
    if (firebaseUsers.length > 0) {
      localStorage.setItem("lms_users_v8", JSON.stringify(firebaseUsers));
      return firebaseUsers;
    }
  } catch (error) {
    console.warn("Firebase user sync unavailable:", error);
  }

  return store.getUsers();
}

async function createFirebaseUserProfile(userId, profile) {
  try {
    await setDoc(doc(db, "users", userId), {
      ...profile,
      updatedAt: new Date().toISOString()
    });
    return true;
  } catch (error) {
    console.warn("Unable to persist user profile to Firebase:", error);
    return false;
  }
}

window.syncUsersFromFirebase = syncUsersFromFirebase;
function getActiveStudentName() {
  return sessionStorage.getItem("lms_student_name") || "Abhishek Prasad";
}

function getCurrentSessionProfile() {
  const users = store.getUsers();
  const activeUid = sessionStorage.getItem("lms_student_uid") || "";
  const activeEmail = (sessionStorage.getItem("lms_student_email") || "").trim().toLowerCase();
  const activeName = (sessionStorage.getItem("lms_student_name") || "").trim().toLowerCase();

  return users.find((user) => {
    if (activeUid && user.id === activeUid) return true;
    if (activeEmail && user.email && user.email.toLowerCase() === activeEmail) return true;
    if (activeName && user.name && user.name.toLowerCase() === activeName) return true;
    return false;
  }) || null;
}

function getDashboardStudentProfile() {
  const users = store.getUsers();
  const selectedUid = sessionStorage.getItem("lms_selected_student_uid") || "";
  const selectedEmail = (sessionStorage.getItem("lms_selected_student_email") || "").trim().toLowerCase();
  const selectedName = (sessionStorage.getItem("lms_selected_student_name") || "").trim().toLowerCase();

  if (!selectedUid && !selectedEmail && !selectedName) {
    return getCurrentSessionProfile();
  }

  return users.find((user) => {
    if (selectedUid && user.id === selectedUid) return true;
    if (selectedEmail && user.email && user.email.toLowerCase() === selectedEmail) return true;
    if (selectedName && user.name && user.name.toLowerCase() === selectedName) return true;
    return false;
  }) || getCurrentSessionProfile();
}

function applyStudentSessionProfile(profile) {
  if (!profile) return;
  if (profile.id) sessionStorage.setItem("lms_student_uid", profile.id);
  if (profile.name) sessionStorage.setItem("lms_student_name", profile.name);
  if (profile.email) sessionStorage.setItem("lms_student_email", profile.email);
}

function applySelectedStudentSessionProfile(profile) {
  if (!profile) return;
  if (profile.id) sessionStorage.setItem("lms_selected_student_uid", profile.id);
  if (profile.name) sessionStorage.setItem("lms_selected_student_name", profile.name);
  if (profile.email) sessionStorage.setItem("lms_selected_student_email", profile.email);
}

// Default Dummy Data
const initialBooks = [
  { id: "BK-1001", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", status: "Available", coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1002", title: "1984", author: "George Orwell", category: "Fiction", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1003", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", status: "Available", coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1004", title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", status: "Available", coverUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1005", title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1006", title: "Clean Code", author: "Robert C. Martin", category: "Technology", status: "Available", coverUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1007", title: "Secondary School Mathematics for Class 8", author: "R.S. Aggarwal", category: "Technology", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1008", title: "Tales from Shakespeare", author: "Charles and Mary Lamb", category: "Fiction", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1009", title: "The Art of Computer Programming", author: "Donald Knuth", category: "Technology", status: "Available", coverUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1010", title: "Indian Art and Culture", author: "Nitin Singhania", category: "History", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1011", title: "A Promised Land", author: "Barack Obama", category: "Biography", status: "Available", coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1012", title: "Discrete Mathematics", author: "Kenneth H. Rosen", category: "Technology", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=400" }
];

const categories = ["Fiction", "Science", "History", "Technology", "Biography"];
const subjects = [
  "Advanced Mathematics", "Quantum Computing", "Deep Learning", "Cosmology", 
  "Medieval Architecture", "Renaissance Art", "Macroeconomics", "Organic Chemistry", 
  "Genetics & Evolution", "The Cold War", "Ancient Empires", "Modern Philosophy"
];
const prefixes = ["Introduction to", "Principles of", "The History of", "Understanding", "Exploring", "Advanced", "Essentials of"];
const authors = ["J. Doe", "A. Smith", "C. Johnson", "M. Davis", "P. Wilson", "T. Miller", "L. Taylor", "B. Anderson", "R. Thomas"];

const generatedBooks = [];
for (let i = 13; i <= 55; i++) {
  const prefix = prefixes[i % prefixes.length];
  const subject = subjects[i % subjects.length];
  const author = authors[i % authors.length];
  const category = categories[i % categories.length];
  const status = (i % 3 === 0) ? "Available" : "Issued";
  
  generatedBooks.push({
    id: `BK-${1000 + i}`,
    title: `${prefix} ${subject}`,
    author: author,
    category: category,
    status: status,
    coverUrl: ""
  });
}

const defaultBooks = [...initialBooks, ...generatedBooks];

const defaultTransactions = [
  {
    transactionId: "TX-1002",
    bookId: "BK-1002",
    bookTitle: "1984",
    studentName: "Abhishek Prasad",
    issueDate: "2026-06-15",
    returnDate: "2026-06-29",
    status: "Issued"
  },
  {
    transactionId: "TX-1005",
    bookId: "BK-1005",
    bookTitle: "Sapiens: A Brief History of Humankind",
    studentName: "Michael Chang",
    issueDate: "2026-05-20",
    returnDate: "2026-07-25",
    status: "Issued"
  },
  {
    transactionId: "TX-1007",
    bookId: "BK-1007",
    bookTitle: "Secondary School Mathematics for Class 8",
    studentName: "Abhishek Prasad",
    issueDate: "2026-05-14",
    returnDate: "2026-05-28",
    status: "Issued"
  },
  {
    transactionId: "TX-1008",
    bookId: "BK-1008",
    bookTitle: "Tales from Shakespeare",
    studentName: "Abhishek Prasad",
    issueDate: "2026-06-02",
    returnDate: "2026-06-16",
    status: "Issued"
  },
  {
    transactionId: "TX-1010",
    bookId: "BK-1010",
    bookTitle: "Indian Art and Culture",
    studentName: "Nisha Kapoor",
    issueDate: "2026-06-05",
    returnDate: "2026-07-10",
    status: "Issued"
  },
  {
    transactionId: "TX-1012",
    bookId: "BK-1012",
    bookTitle: "Discrete Mathematics",
    studentName: "Priya Sharma",
    issueDate: "2026-05-28",
    returnDate: "2026-07-15",
    status: "Issued"
  }
];

const defaultUsers = [
  {
    id: "LIB-8B-2026",
    name: "Abhishek Prasad",
    department: "Computer Science",
    email: "abhishek.prasad@booknest.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 3,
    overdueCount: 1,
    borrowedBooks: [
      { title: "Secondary School Mathematics for Class 8", bookId: "BK-1007", issueDate: "2026-05-14", returnBy: "2026-05-28", status: "Overdue" },
      { title: "Tales from Shakespeare", bookId: "BK-1008", issueDate: "2026-06-02", returnBy: "2026-06-16", status: "Due Soon" },
      { title: "1984", bookId: "BK-1002", issueDate: "2026-06-15", returnBy: "2026-06-29", status: "Due Soon" }
    ]
  },
  {
    id: "LIB-8C-2027",
    name: "Nisha Kapoor",
    department: "Arts",
    email: "nisha.kapoor@booknest.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 1,
    overdueCount: 0,
    borrowedBooks: [
      { title: "Indian Art and Culture", bookId: "BK-1010", issueDate: "2026-06-05", returnBy: "2026-06-19", status: "Due Soon" }
    ]
  },
  {
    id: "LIB-8D-2028",
    name: "Rahul Singh",
    department: "Physics",
    email: "rahul.singh@booknest.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 0,
    overdueCount: 0,
    borrowedBooks: []
  },
  {
    id: "LIB-8E-2029",
    name: "Priya Sharma",
    department: "Mathematics",
    email: "priya.sharma@booknest.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 3,
    overdueCount: 0,
    borrowedBooks: [
      { title: "Discrete Mathematics", bookId: "BK-1012", issueDate: "2026-05-28", returnBy: "2026-06-11", status: "Due Soon" },
      { title: "Linear Algebra", bookId: "BK-1014", issueDate: "2026-05-30", returnBy: "2026-06-13", status: "Due Soon" },
      { title: "Probability Theory", bookId: "BK-1015", issueDate: "2026-06-01", returnBy: "2026-06-15", status: "Due Soon" }
    ]
  },
  {
    id: "LIB-9B-2039",
    name: "Raima Dutta",
    department: "Computer Science",
    email: "raimadutta@gmail.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 1,
    overdueCount: 0,
    borrowedBooks: [
      { title: "To Kill a Mockingbird", bookId: "BK-1020", issueDate: "2026-06-10", returnBy: "2026-06-24", status: "Due Soon" }
    ]
  },
  {
    id: "LIB-9C-2040",
    name: "Iram Jahan",
    department: "Computer Science",
    email: "iramjahan@gmail.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 1,
    overdueCount: 0,
    borrowedBooks: [
      { title: "To Kill a Mockingbird", bookId: "BK-1020", issueDate: "2026-06-10", returnBy: "2026-06-24", status: "Due Soon" }
    ]
  },
  {
    id: "LIB-9D-2041",
    name: "Anwesha Singha",
    department: "Computer Science",
    email: "anwesha.singha@gmail.com",
    status: "Active",
    membership: "Student",
    borrowedCount: 1,
    overdueCount: 0,
    borrowedBooks: [
      { title: "To Kill a Mockingbird", bookId: "BK-1020", issueDate: "2026-06-10", returnBy: "2026-06-24", status: "Due Soon" }
    ]
  }
];

async function loadFirebaseCollection(cacheKey, collectionName, fallback) {
  try {
    const snapshot = await getDocs(collection(db, collectionName));
    if (!snapshot.empty) {
      const rows = snapshot.docs.map((docSnap) => {
        const data = docSnap.data() || {};
        return {
          ...data,
          ...(docSnap.id ? { id: docSnap.id } : {})
        };
      });
      localStorage.setItem(cacheKey, JSON.stringify(rows));
      return rows;
    }
  } catch (error) {
    console.warn(`Firestore read failed for ${collectionName}:`, error);
  }

  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch (error) {
      console.warn(`Invalid cached ${collectionName} payload:`, error);
    }
  }

  localStorage.setItem(cacheKey, JSON.stringify(fallback));
  return fallback;
}

async function persistCollectionToFirebase(collectionName, rows, idField = "id") {
  try {
    const writes = rows.map((row) => {
      const normalized = {
        ...row,
        ...(row[idField] ? { [idField]: row[idField] } : {})
      };
      const docId = normalized[idField] || row.id || row.transactionId || Math.random().toString(36).substring(2, 10);
      return setDoc(doc(db, collectionName, String(docId)), {
        ...normalized,
        updatedAt: new Date().toISOString()
      });
    });

    const writePromise = Promise.all(writes);
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 5000));
    await Promise.race([writePromise, timeoutPromise]);
  } catch (error) {
    console.warn(`Firestore persistence failed for ${collectionName}:`, error);
  }
}

async function persistUsersToFirebase(users) {
  try {
    const snapshot = await getDocs(collection(db, "users"));
    const firebaseUsers = snapshot.docs.map((userDoc) => ({ id: userDoc.id, ...userDoc.data() }));
    const userMap = new Map(firebaseUsers.map((user) => [user.email?.toLowerCase(), user]));

    const writes = [];
    for (const user of users) {
      if (!user.email) continue;
      const emailKey = user.email.toLowerCase();
      const existing = userMap.get(emailKey);
      const targetId = existing?.id || user.id || emailKey;

      writes.push(setDoc(doc(db, "users", targetId), {
        ...user,
        email: user.email,
        updatedAt: new Date().toISOString()
      }));
    }

    const writePromise = Promise.all(writes);
    const timeoutPromise = new Promise((resolve) => setTimeout(resolve, 5000));
    await Promise.race([writePromise, timeoutPromise]);
  } catch (error) {
    console.warn("Firestore user persistence unavailable:", error);
  }
}

// Database state wrappers
const store = {
  getBooks: () => {
    const books = localStorage.getItem("lms_books_v8");
    if (!books) {
      return defaultBooks;
    }
    return JSON.parse(books);
  },
  saveBooks: async (books) => {
    localStorage.setItem("lms_books_v8", JSON.stringify(books));
    persistCollectionToFirebase("books", books, "id").catch((error) => console.warn("Firestore books persistence unavailable:", error));
    store.syncToBackend();
  },
  getTransactions: () => {
    const tx = localStorage.getItem("lms_issued_transactions_v8");
    if (!tx) {
      return defaultTransactions;
    }
    return JSON.parse(tx);
  },
  saveTransactions: async (transactions) => {
    localStorage.setItem("lms_issued_transactions_v8", JSON.stringify(transactions));
    persistCollectionToFirebase("transactions", transactions, "transactionId").catch((error) => console.warn("Firestore transactions persistence unavailable:", error));
    store.syncToBackend();
  },
  getUsers: () => {
    const stored = localStorage.getItem("lms_users_v8");
    if (!stored) {
      return [];
    }
    try {
      const parsed = JSON.parse(stored);
      if (!Array.isArray(parsed)) {
        throw new Error("Invalid users payload");
      }
      return parsed;
    } catch (e) {
      localStorage.setItem("lms_users_v8", JSON.stringify([]));
      return [];
    }
  },
  saveUsers: async (users) => {
    localStorage.setItem("lms_users_v8", JSON.stringify(users));
    persistUsersToFirebase(users).catch((error) => console.warn("Firestore user persistence unavailable:", error));
    store.syncToBackend();
  },
  syncToBackend: () => {
    const books = JSON.parse(localStorage.getItem("lms_books_v8") || "[]");
    const transactions = JSON.parse(localStorage.getItem("lms_issued_transactions_v8") || "[]");
    const users = JSON.parse(localStorage.getItem("lms_users_v8") || "[]");

    persistCollectionToFirebase("books", books, "id");
    persistCollectionToFirebase("transactions", transactions, "transactionId");
    persistCollectionToFirebase("users", users, "id");
  },
  syncFromBackend: async () => {
    try {
      const [books, transactions, users] = await Promise.all([
        loadFirebaseCollection("lms_books_v8", "books", defaultBooks),
        loadFirebaseCollection("lms_issued_transactions_v8", "transactions", defaultTransactions),
        loadFirebaseCollection("lms_users_v8", "users", defaultUsers)
      ]);

      localStorage.setItem("lms_books_v8", JSON.stringify(books));
      localStorage.setItem("lms_issued_transactions_v8", JSON.stringify(transactions));
      localStorage.setItem("lms_users_v8", JSON.stringify(users));

      updateStats();
      renderAll();
      updateNotifications();
    } catch (err) {
      console.error("Error syncing from Firebase:", err);
    }
  }
};

// Application State
let currentSection = "dashboard";
let selectedBooks = new Set(); // Track selected books for multi-issue

// DOM DOM Elements
const loginSection = document.getElementById("login-section");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const togglePasswordBtn = document.getElementById("toggle-password");
const eyeIcon = document.getElementById("eye-icon");

const appWrapper = document.getElementById("app-wrapper");
const logoutBtn = document.getElementById("logout-button");
const navLinks = document.querySelectorAll(".nav-link");

// Stats counters
const statTotalBooks = document.getElementById("stat-total-books");
const statIssuedBooks = document.getElementById("stat-issued-books");
const statAvailableBooks = document.getElementById("stat-available-books");

// Tables, Grids & Bodies
const dashboardRecentTbody = document.getElementById("dashboard-recent-tbody");
const booksGrid = document.getElementById("books-grid");
const issuedTbody = document.getElementById("issued-tbody");

// Search inputs
const dashboardSearch = document.getElementById("dashboard-search");
const bookSearch = document.getElementById("book-search");
const bookFilterStatus = document.getElementById("book-filter-status");
const issuedSearch = document.getElementById("issued-search");

// Dialog Modals
const bookDialog = document.getElementById("book-dialog");
const bookForm = document.getElementById("book-form");
const bookDialogTitle = document.getElementById("book-dialog-title");
const bookDialogError = document.getElementById("book-dialog-error");
const bookActionMode = document.getElementById("book-action-mode");
const bookOriginalId = document.getElementById("book-original-id");

const issueDialog = document.getElementById("issue-dialog");
const issueForm = document.getElementById("issue-form");
const issueBookSelect = document.getElementById("issue-book-select");
const issueDateInput = document.getElementById("issue-date");
const issueDialogError = document.getElementById("issue-dialog-error");

// Host User Dashboard Elements
const hostUsersTbody = document.getElementById("host-users-tbody");
const hostUserListPanel = document.getElementById("host-user-list-panel");
const hostUserDetailView = document.getElementById("host-user-detail-view");
const hostUserBackBtn = document.getElementById("host-user-back-btn");
const hostUserDetailInitials = document.getElementById("host-user-detail-initials");
const hostUserDetailName = document.getElementById("host-user-detail-name");
const hostUserDetailDepartment = document.getElementById("host-user-detail-department");
const hostUserDetailEmail = document.getElementById("host-user-detail-email");
const hostUserDetailUID = document.getElementById("host-user-detail-uid");
const hostUserDetailStatus = document.getElementById("host-user-detail-status");
const hostUserDetailBorrowed = document.getElementById("host-user-detail-borrowed");
const hostUserDetailOverdue = document.getElementById("host-user-detail-overdue");
const hostUserDetailMembership = document.getElementById("host-user-detail-membership");
const hostUserBorrowedTbody = document.getElementById("host-user-borrowed-tbody");

// Trigger Buttons
const addBookBtn = document.getElementById("add-book-btn");
const booksIssueBtn = document.getElementById("books-issue-btn");

// ================= 1. AUTHENTICATION & LOGIN MANAGEMENT =================

let slideshowInterval = null;
let currentSlideIndex = 0;

function startSlideshow() {
  const slides = document.querySelectorAll(".login-slideshow .slide");
  if (slides.length === 0) return;

  currentSlideIndex = 0;

  if (slideshowInterval) {
    clearInterval(slideshowInterval);
  }

  slides.forEach((slide, idx) => {
    const isActive = idx === currentSlideIndex;
    slide.classList.toggle("active", isActive);
    slide.style.visibility = isActive ? "visible" : "hidden";
  });

  slideshowInterval = setInterval(() => {
    const previousSlide = slides[currentSlideIndex];
    previousSlide.classList.remove("active");
    previousSlide.style.visibility = "hidden";

    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    const nextSlide = slides[currentSlideIndex];
    nextSlide.classList.add("active");
    nextSlide.style.visibility = "visible";
  }, 3000);
}

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }
}

// Check auth state on launch
async function checkAuth() {
  const isLoggedIn = sessionStorage.getItem("lms_logged_in") === "true";
  if (!isLoggedIn) {
    showLogin();
    return;
  }

  await syncUsersFromFirebase();
  store.syncFromBackend();
  showDashboard();
}

function showLogin() {
  loginSection.classList.remove("hidden");
  appWrapper.classList.add("hidden");
  // Set inert to app-wrapper for focus management
  appWrapper.setAttribute("inert", "");
  loginSection.removeAttribute("inert");
  
  // Start the background slideshow
  startSlideshow();
}

function showDashboard() {
  loginSection.classList.add("hidden");
  appWrapper.classList.remove("hidden");
  // Manage inert states
  loginSection.setAttribute("inert", "");
  appWrapper.removeAttribute("inert");
  
  // Stop the background slideshow to save resources when logged in
  stopSlideshow();
  
  // Show/hide host-only buttons based on role
  toggleHostOnlyButtons();
  // Update account header/view based on role (student vs host)
  toggleAccountView();
  
  // Render and update
  updateStats();
  renderAll();

  // If no section is currently active, set a default
  if (!currentSection) {
    const role = sessionStorage.getItem("lms_role") || "student";
    switchSection(role === "host" ? "issued" : "dashboard");
  }
}

function toggleHostOnlyButtons() {
  const role = sessionStorage.getItem("lms_role") || "student";
  const hostOnlyButtons = document.querySelectorAll(".host-only-btn");
  const studentOnlyButtons = document.querySelectorAll(".student-only-btn");
  
  hostOnlyButtons.forEach(btn => {
    if (role === "host") {
      btn.style.display = "";
    } else {
      btn.style.display = "none";
    }
  });

  studentOnlyButtons.forEach(btn => {
    if (role === "student") {
      btn.style.display = "";
    } else {
      btn.style.display = "none";
    }
  });
}

// Password toggle eye icon
togglePasswordBtn.addEventListener("click", () => {
  const isPassword = passwordInput.getAttribute("type") === "password";
  passwordInput.setAttribute("type", isPassword ? "text" : "password");
  
  // Toggle icon visually
  if (isPassword) {
    // Show slashed eye or just toggle stroke/opacity
    eyeIcon.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    `;
    togglePasswordBtn.setAttribute("aria-label", "Hide password");
  } else {
    eyeIcon.innerHTML = `
      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
      <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
    `;
    togglePasswordBtn.setAttribute("aria-label", "Show password");
  }
});

// Login execution
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const authMode = document.getElementById("auth-action-mode")?.value || "login";
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  const role = document.getElementById("login-role")?.value || "student";

  if (authMode === "signup") {
    const fullname = document.getElementById("fullname").value.trim();
    const department = document.getElementById("department").value.trim();
    
    if (!fullname || !department) {
      loginError.textContent = "Please fill in all registration fields.";
      loginError.classList.remove("hidden");
      return;
    }

    createUserWithEmailAndPassword(auth, username, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const libraryId = `LIB-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date().getFullYear()}`;
        
        const userProfile = {
          name: fullname,
          email: username,
          department: department,
          id: libraryId,
          status: "Active",
          borrowedBooks: [],
          notifications: []
        };
        
        return setDoc(doc(db, "users", user.uid), userProfile)
          .catch((fsError) => {
            console.warn("Firestore profile write bypassed: ", fsError);
            return Promise.resolve();
          })
          .then(() => {
            const users = store.getUsers();
            const existingIdx = users.findIndex(u => u.name.toLowerCase() === fullname.toLowerCase());
            if (existingIdx !== -1) {
              users[existingIdx] = userProfile;
            } else {
              users.push(userProfile);
            }
            store.saveUsers(users);
            localStorage.setItem("lms_users_v8", JSON.stringify(users));
            
            sessionStorage.setItem("lms_student_uid", libraryId);
            sessionStorage.setItem("lms_student_name", fullname);
            sessionStorage.setItem("lms_student_email", username);
            
            loginError.classList.add("hidden");
            sessionStorage.setItem("lms_logged_in", "true");
            sessionStorage.setItem("lms_role", "student");
            usernameInput.value = "";
            passwordInput.value = "";
            document.getElementById("fullname").value = "";
            document.getElementById("department").value = "";
            
            showCustomAlert("Congratulation! Your account has been registered successfully.", "Registration Complete", "🎉");
            showDashboard();
            switchSection("dashboard");
          });
      })
      .catch((error) => {
        loginError.textContent = error.message;
        loginError.classList.remove("hidden");
      });
  } else {
    // Login Mode
    const loginEmail = username.trim().toLowerCase();
    const firebaseLoginEmail = loginEmail.includes("@")
      ? loginEmail
      : `${loginEmail}@booknest.com`;
    const existingStudentProfile = store.getUsers().find(user => user.email && user.email.toLowerCase() === firebaseLoginEmail);

    signInWithEmailAndPassword(auth, firebaseLoginEmail, password)
      .then(async (userCredential) => {
        const user = userCredential.user;
        let docSnap;
        try {
          docSnap = await getDoc(doc(db, "users", user.uid));
        } catch (fsError) {
          console.warn("Firestore profile read bypassed: ", fsError);
          docSnap = null;
        }

        let profile = null;
        if (docSnap && docSnap.exists()) {
          profile = docSnap.data();
        } else if (existingStudentProfile) {
          profile = {
            ...existingStudentProfile,
            email: existingStudentProfile.email,
            updatedAt: new Date().toISOString()
          };
        } else {
          const generatedId = `LIB-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${new Date().getFullYear()}`;
          profile = {
            id: generatedId,
            name: role === "host" ? "Host Admin" : firebaseLoginEmail.split("@")[0],
            department: role === "host" ? "Library Admin" : "General",
            email: firebaseLoginEmail,
            status: "Active",
            membership: role === "host" ? "Host" : "Student",
            borrowedBooks: [],
            notifications: []
          };
          await createFirebaseUserProfile(user.uid, profile);
        }

        const users = store.getUsers();
        const existingIdx = users.findIndex(u => u.email && u.email.toLowerCase() === profile.email.toLowerCase());
        if (existingIdx !== -1) {
          users[existingIdx] = profile;
        } else {
          users.push(profile);
        }
        store.saveUsers(users);
        localStorage.setItem("lms_users_v8", JSON.stringify(users));

        sessionStorage.setItem("lms_student_uid", profile.id);
        sessionStorage.setItem("lms_student_name", profile.name);
        sessionStorage.setItem("lms_student_email", profile.email || firebaseLoginEmail);
        loginError.classList.add("hidden");
        sessionStorage.setItem("lms_logged_in", "true");
        sessionStorage.setItem("lms_role", role);
        usernameInput.value = "";
        passwordInput.value = "";
        showDashboard();
        switchSection(role === "host" ? "issued" : "dashboard");
      })
      .catch((error) => {
        loginError.textContent = error.message;
        loginError.classList.remove("hidden");
        usernameInput.focus();
      });
  }
});

// Logout execution
logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("lms_logged_in");
  sessionStorage.removeItem("lms_role");
  const loginRoleInput = document.getElementById("login-role");
  if (loginRoleInput) loginRoleInput.value = "student";
  showLogin();
});


// ================= 2. PAGE NAVIGATION =================

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    const target = link.getAttribute("data-target");
    if (target === "notifications") {
      sessionStorage.setItem("lms_notifications_dismissed", "true");
      updateNotifications();
    }
    switchSection(target);
  });
});

function switchSection(targetSection) {
  // Update active state in nav links
  navLinks.forEach(link => {
    if (link.getAttribute("data-target") === targetSection) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // Hide all sections
  document.getElementById("section-dashboard").classList.add("hidden");
  document.getElementById("section-books").classList.add("hidden");
  document.getElementById("section-future").classList.add("hidden");
  const sectionEbook = document.getElementById("section-ebook");
  if (sectionEbook) sectionEbook.classList.add("hidden");
  document.getElementById("section-issued").classList.add("hidden");
  const sectionNotif = document.getElementById("section-notifications");
  if (sectionNotif) sectionNotif.classList.add("hidden");

  // Show active section
  const activeSecEl = document.getElementById(`section-${targetSection}`);
  if (activeSecEl) activeSecEl.classList.remove("hidden");
  currentSection = targetSection;

  // Render content
  renderAll();
}


// ================= 3. STATS COMPUTATION & RENDERING =================

function updateStats() {
  const books = store.getBooks();
  const total = books.length;
  const issued = books.filter(b => b.status === "Issued").length;
  const available = total - issued;

  if (statTotalBooks) statTotalBooks.textContent = total;
  if (statIssuedBooks) statIssuedBooks.textContent = issued;
  if (statAvailableBooks) statAvailableBooks.textContent = available;

  // Dynamic student personal dashboard stats
  const studentStatIssued = document.getElementById("student-stat-issued");
  const studentStatOverdue = document.getElementById("student-stat-overdue");
  const studentStatReturned = document.getElementById("student-stat-returned");
  
  if (studentStatIssued || studentStatOverdue || studentStatReturned) {
    const users = store.getUsers();
    const student = getCurrentSessionProfile() || users.find(u => u.name === getActiveStudentName());
    if (student) {
      const activeIssued = (student.borrowedBooks || []).filter(b => b.status === "Due Soon" || b.status === "Overdue" || b.status === "Borrowed").length;
      const activeOverdue = (student.borrowedBooks || []).filter(b => b.status === "Overdue").length;
      
      if (studentStatIssued) {
        studentStatIssued.innerHTML = `${activeIssued} <span>/ 5 book limit</span>`;
      }
      if (studentStatOverdue) {
        studentStatOverdue.textContent = activeOverdue;
      }
      if (studentStatReturned) {
        // Calculate based on initial 18 + any newly returned books from transactions
        const transactions = store.getTransactions();
        const newReturned = transactions.filter(t => t.studentName === getActiveStudentName() && t.status === "Returned").length;
        studentStatReturned.textContent = 18 + newReturned;
      }
    }
  }
}

const staticReturnedBooks = [
  { title: "DAV Textbook: English Literature for Class VIII", author: "DAV Board Publication", issueDate: "11 May 2026", returnDate: "25 May 2026", status: "Returned On Time" },
  { title: "The Discovery of India", author: "Jawaharlal Nehru", issueDate: "26 Apr 2026", returnDate: "10 May 2026", status: "Returned On Time" },
  { title: "Clean Code", author: "Robert C. Martin", issueDate: "12 Apr 2026", returnDate: "26 Apr 2026", status: "Returned On Time" },
  { title: "A Brief History of Time", author: "Stephen Hawking", issueDate: "28 Mar 2026", returnDate: "11 Apr 2026", status: "Returned On Time" },
  { title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", issueDate: "14 Mar 2026", returnDate: "28 Mar 2026", status: "Returned On Time" },
  { title: "1984", author: "George Orwell", issueDate: "28 Feb 2026", returnDate: "14 Mar 2026", status: "Returned On Time" },
  { title: "To Kill a Mockingbird", author: "Harper Lee", issueDate: "14 Feb 2026", returnDate: "28 Feb 2026", status: "Returned On Time" },
  { title: "The Selfish Gene", author: "Richard Dawkins", issueDate: "01 Feb 2026", returnDate: "15 Feb 2026", status: "Returned On Time" },
  { title: "Indian Art and Culture", author: "Nitin Singhania", issueDate: "18 Jan 2026", returnDate: "01 Feb 2026", status: "Returned On Time" },
  { title: "The Art of Computer Programming", author: "Donald Knuth", issueDate: "04 Jan 2026", returnDate: "18 Jan 2026", status: "Returned On Time" },
  { title: "A Promised Land", author: "Barack Obama", issueDate: "21 Dec 2025", returnDate: "04 Jan 2026", status: "Returned On Time" },
  { title: "Discrete Mathematics", author: "Kenneth H. Rosen", issueDate: "07 Dec 2025", returnDate: "21 Dec 2025", status: "Returned On Time" },
  { title: "Introduction to Quantum Computing", author: "C. Johnson", issueDate: "20 Nov 2025", returnDate: "08 Dec 2025", status: "Returned Late" },
  { title: "Principles of Deep Learning", author: "M. Davis", issueDate: "06 Nov 2025", returnDate: "20 Nov 2025", status: "Returned On Time" },
  { title: "The History of Cosmology", author: "P. Wilson", issueDate: "23 Oct 2025", returnDate: "06 Nov 2025", status: "Returned On Time" },
  { title: "Understanding Medieval Architecture", author: "T. Miller", issueDate: "09 Oct 2025", returnDate: "23 Oct 2025", status: "Returned On Time" },
  { title: "Exploring Renaissance Art", author: "L. Taylor", issueDate: "25 Sep 2025", returnDate: "09 Oct 2025", status: "Returned On Time" },
  { title: "Advanced Macroeconomics", author: "B. Anderson", issueDate: "11 Sep 2025", returnDate: "25 Sep 2025", status: "Returned On Time" }
];

function renderStudentProfile() {
  const role = sessionStorage.getItem("lms_role") || "student";
  if (role !== "student") return;

  const profile = getDashboardStudentProfile();
  const name = (profile && profile.name) || sessionStorage.getItem("lms_student_name") || "Abhishek Prasad";
  const uid = (profile && profile.id) || sessionStorage.getItem("lms_student_uid") || "LIB-8B-2026";
  const dept = profile ? profile.department : "Computer Science";

  const avatarEl = document.getElementById("student-profile-avatar");
  const nameEl = document.getElementById("student-profile-name");
  const deptEl = document.getElementById("student-profile-dept");
  const uidEl = document.getElementById("student-profile-uid");

  if (nameEl) nameEl.textContent = name;
  if (uidEl) uidEl.textContent = uid;
  if (deptEl) deptEl.textContent = dept;
  if (avatarEl) {
    const initials = name.split(" ").map(n => n[0]).join("").toUpperCase().substring(0, 2);
    avatarEl.textContent = initials || "AP";
  }
}
window.renderStudentProfile = renderStudentProfile;

function renderStudentHistoryTable() {
  renderStudentProfile();
  const tbody = document.getElementById("student-history-tbody");
  if (!tbody) return;
  
  tbody.innerHTML = "";
  
  const users = store.getUsers();
  const student = getDashboardStudentProfile() || users.find(u => u.name === getActiveStudentName());
  if (!student) return;
  
  const books = store.getBooks();
  const activeBooks = student.borrowedBooks || [];
  
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d)) return dateStr;
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    } catch (err) {
      return dateStr;
    }
  };

  // 1. Currently Issued (Active)
  activeBooks.forEach(b => {
    const bookData = books.find(bk => bk.id === b.bookId) || {};
    const author = bookData.author || "Unknown";
    
    const tr = document.createElement("tr");
    const displayIssue = formatDate(b.issueDate);
    const displayReturn = formatDate(b.returnBy);
    
    if (b.status === "Overdue") {
      tr.classList.add("ma-row-alert");
      tr.innerHTML = `
        <td>
          <strong>${escapeHTML(b.title)}</strong>
          <span class="ma-title-subtext">Author: ${escapeHTML(author)}</span>
        </td>
        <td>${escapeHTML(displayIssue)}</td>
        <td><span class="ma-alert-tag">${escapeHTML(displayReturn)}</span></td>
        <td><span class="ma-alert-tag">Overdue</span></td>
        <td><button class="ma-action-button ma-button-locked" onclick="handleRenewalLockedClick()">Renewal Locked</button></td>
      `;
    } else {
      tr.innerHTML = `
        <td>
          <strong>${escapeHTML(b.title)}</strong>
          <span class="ma-title-subtext">Author: ${escapeHTML(author)}</span>
        </td>
        <td>${escapeHTML(displayIssue)}</td>
        <td><strong>${escapeHTML(displayReturn)}</strong></td>
        <td><span class="ma-status-active">Borrowed</span></td>
        <td><button class="ma-action-button" onclick="openRenewalDialog('${escapeHTML(b.bookId)}')">Request Renewal</button></td>
      `;
    }
    tbody.appendChild(tr);
  });
  
  // 2. Returned Transactions (Active)
  const transactions = store.getTransactions();
  const userReturnedTx = transactions.filter(t => t.studentName === getActiveStudentName() && t.status === "Returned");
  
  userReturnedTx.forEach(tx => {
    const tr = document.createElement("tr");
    const bookData = books.find(bk => bk.id === tx.bookId) || {};
    const author = bookData.author || "Unknown";
    
    const displayIssue = formatDate(tx.issueDate);
    const displayReturn = formatDate(tx.returnDate);
    
    tr.innerHTML = `
      <td>
        <strong>${escapeHTML(tx.bookTitle)}</strong>
        <span class="ma-title-subtext">Author: ${escapeHTML(author)}</span>
      </td>
      <td>${escapeHTML(displayIssue)}</td>
      <td>${escapeHTML(displayReturn)}</td>
      <td><span class="ma-status-success">Returned On Time</span></td>
      <td>—</td>
    `;
    tbody.appendChild(tr);
  });
  
  // 3. Static Historical returned books
  staticReturnedBooks.forEach(b => {
    const tr = document.createElement("tr");
    const statusClass = b.status === "Returned Late" ? "ma-status-late" : "ma-status-success";
    
    let returnCell = b.returnDate;
    if (b.status === "Returned Late") {
      returnCell = `<span class="ma-alert-tag">${escapeHTML(b.returnDate)}</span>`;
    }
    
    tr.innerHTML = `
      <td>
        <strong>${escapeHTML(b.title)}</strong>
        <span class="ma-title-subtext">Author: ${escapeHTML(b.author)}</span>
      </td>
      <td>${escapeHTML(b.issueDate)}</td>
      <td>${returnCell}</td>
      <td><span class="${statusClass}">${escapeHTML(b.status)}</span></td>
      <td>—</td>
    `;
    tbody.appendChild(tr);
  });
}

function sendReminder(bookTitle, studentName) {
  const users = store.getUsers();
  const matchedUser = users.find(u => u.name.toLowerCase() === studentName.trim().toLowerCase());
  
  if (matchedUser) {
    if (!matchedUser.notifications) {
      matchedUser.notifications = [];
    }
    const reminderText = `🔔 Reminder from Librarian: Please submit the book '${bookTitle}' immediately.`;
    if (!matchedUser.notifications.includes(reminderText)) {
      matchedUser.notifications.push(reminderText);
      store.saveUsers(users);
    }
  }
  
  sessionStorage.removeItem("lms_notifications_dismissed");
  showCustomAlert(`Reminder sent successfully to ${studentName}!`, "Reminder Sent", "🔔");
  updateNotifications();
}
window.sendReminder = sendReminder;

function renderHostHistoryTable() {
  const tbody = document.getElementById("host-history-tbody");
  if (!tbody) return;
  
  tbody.innerHTML = "";
  
  const transactions = store.getTransactions();
  const users = store.getUsers();
  
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d)) return dateStr;
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    } catch (err) {
      return dateStr;
    }
  };

  // 1. Add active transactions
  transactions.forEach(tx => {
    if (!tx || !tx.studentName) return;
    const matchedUser = users.find(u => u.name && tx.studentName && u.name.toLowerCase() === tx.studentName.toLowerCase());
    const libraryUid = matchedUser ? matchedUser.id : "LIB-9B-2039";
    
    const isReturned = tx.status === "Returned";
    let statusBadge = "";
    let actionCell = "—";
    
    if (isReturned) {
      statusBadge = `<span class="ma-status-success">Returned On Time</span>`;
    } else {
      const today = new Date();
      const dueDate = new Date(tx.returnDate);
      if (dueDate < today) {
        statusBadge = `<span class="ma-alert-tag">Overdue</span>`;
      } else {
        statusBadge = `<span class="ma-status-active">Borrowed</span>`;
      }
      actionCell = `<button class="ma-action-button" onclick="sendReminder('${escapeHTML(tx.bookTitle)}', '${escapeHTML(tx.studentName)}')">Send Reminder</button>`;
    }
    
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${escapeHTML(tx.bookTitle)}</strong> <span class="text-muted" style="font-size:0.8rem;">(${escapeHTML(tx.bookId)})</span></td>
      <td>${escapeHTML(tx.studentName)}</td>
      <td><code>${escapeHTML(libraryUid)}</code></td>
      <td>${escapeHTML(formatDate(tx.issueDate))}</td>
      <td>${escapeHTML(formatDate(tx.returnDate))}</td>
      <td>${statusBadge}</td>
      <td>${actionCell}</td>
    `;
    tbody.appendChild(tr);
  });

  // 2. Add static historical returned books dynamically distributed among other members
  const studentNames = ["Abhishek Prasad", "Nisha Kapoor", "Rahul Singh", "Priya Sharma", "Raima Dutta"];
  
  staticReturnedBooks.forEach((b, idx) => {
    const assignedName = studentNames[idx % studentNames.length];
    const matchedUser = users.find(u => u.name === assignedName);
    const libraryUid = matchedUser ? matchedUser.id : "#LIB-XXXX";
    
    const statusClass = b.status === "Returned Late" ? "ma-status-late" : "ma-status-success";
    const statusText = b.status === "Returned Late" ? "Returned Late" : "Returned On Time";
    const statusBadge = `<span class="${statusClass}">${statusText}</span>`;
    
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${escapeHTML(b.title)}</strong></td>
      <td>${escapeHTML(assignedName)}</td>
      <td><code>${escapeHTML(libraryUid)}</code></td>
      <td>${escapeHTML(b.issueDate)}</td>
      <td>${escapeHTML(b.returnDate)}</td>
      <td>${statusBadge}</td>
      <td>—</td>
    `;
    tbody.appendChild(tr);
  });
}

// Global render trigger
function renderAll() {
  if (currentSection === "dashboard") {
    renderDashboardTable();
  } else if (currentSection === "books") {
    renderBooksTable();
  } else if (currentSection === "issued") {
    renderIssuedTable();
    toggleAccountView();
  }
  renderStudentHistoryTable();
  renderHostHistoryTable();
}

// Toggle the e-book portal overlay
function toggleEbookPortal() {
  const portal = document.getElementById('ebook-portal');
  if (!portal) return;
  const isHidden = portal.classList.contains('hidden');
  if (isHidden) {
    portal.classList.remove('hidden');
    document.body.classList.add('no-scroll');
  } else {
    portal.classList.add('hidden');
    document.body.classList.remove('no-scroll');
  }
}
window.toggleEbookPortal = toggleEbookPortal;

function toggleAccountView() {
  const role = sessionStorage.getItem("lms_role") || "student";
  const studentView = document.getElementById("student-account-view");
  const hostView = document.getElementById("host-account-view");
  const accountHeader = document.getElementById("account-header");
  const accountTitle = document.getElementById("account-section-title");
  const accountDescription = document.getElementById("account-section-description");

  if (role === "host") {
    if (studentView) studentView.classList.add("hidden");
    if (hostView) hostView.classList.remove("hidden");
    if (accountHeader) accountHeader.classList.remove("hidden");
    if (accountTitle) {
      accountTitle.innerHTML = `Admin Portal <span style="font-size:0.7rem; font-weight:700; text-transform:uppercase; letter-spacing:0.05em; background:#3b82f6; color:#fff; padding:2px 8px; border-radius:4px; margin-left:10px; vertical-align:middle; display:inline-block;">Host</span>`;
    }
    if (accountDescription) accountDescription.textContent = "UID: #LIB-HOST-001 | Designation: Chief Librarian | Status: Active Session";
    showHostUsersList();
  } else {
    if (studentView) studentView.classList.remove("hidden");
    if (hostView) hostView.classList.add("hidden");
    if (accountHeader) accountHeader.classList.add("hidden");
    if (accountTitle) accountTitle.textContent = "Personal Dashboard";
    if (accountDescription) accountDescription.textContent = "View your library account details and current activity.";
  }
}

function renderHostUsersList() {
  if (!hostUsersTbody) return;
  hostUsersTbody.innerHTML = "";

  const users = store.getUsers();
  users.forEach(user => {
    const row = document.createElement("tr");
    row.className = "host-user-row";
    row.setAttribute("tabindex", "0");
    row.setAttribute("role", "button");
    row.setAttribute("aria-label", `View details for ${user.name}`);
    row.innerHTML = `
      <td><button type="button" class="host-user-name-link">${escapeHTML(user.name)}</button></td>
      <td>${escapeHTML(user.department)}</td>
      <td>${escapeHTML(user.id)}</td>
      <td><span class="badge badge-available">${escapeHTML(user.status)}</span></td>
    `;
    const selectRow = () => {
      setSelectedHostUserRow(row);
      showHostUserDetail(user.id);
    };
    row.addEventListener("click", selectRow);
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectRow();
      }
    });
    hostUsersTbody.appendChild(row);
  });
}

function showHostUsersList() {
  if (hostUserListPanel) hostUserListPanel.classList.remove("hidden");
  if (hostUserDetailView) hostUserDetailView.classList.add("hidden");
  const hostHistoryPanel = document.getElementById("host-history-panel");
  if (hostHistoryPanel) hostHistoryPanel.classList.remove("hidden");
  renderHostUsersList();
  renderHostHistoryTable();
}

function setSelectedHostUserRow(row) {
  const rows = hostUsersTbody ? hostUsersTbody.querySelectorAll(".host-user-row") : [];
  rows.forEach(r => r.classList.remove("selected-user-row"));
  if (row) row.classList.add("selected-user-row");
}

function showHostUserDetail(userId) {
  const users = store.getUsers();
  const user = users.find(u => u.id === userId);
  if (!user) return;

  if (hostUserListPanel) hostUserListPanel.classList.add("hidden");
  if (hostUserDetailView) hostUserDetailView.classList.remove("hidden");
  const hostHistoryPanel = document.getElementById("host-history-panel");
  if (hostHistoryPanel) hostHistoryPanel.classList.add("hidden");

  if (hostUserDetailInitials) hostUserDetailInitials.textContent = user.name.split(" ").map(word => word[0]).join("").slice(0, 2).toUpperCase();
  if (hostUserDetailName) hostUserDetailName.textContent = user.name;
  if (hostUserDetailDepartment) hostUserDetailDepartment.textContent = user.department;
  if (hostUserDetailEmail) hostUserDetailEmail.textContent = user.email;
  if (hostUserDetailUID) hostUserDetailUID.textContent = user.id;
  if (hostUserDetailStatus) hostUserDetailStatus.textContent = user.status;
  if (hostUserDetailBorrowed) hostUserDetailBorrowed.textContent = user.borrowedCount.toString();
  if (hostUserDetailOverdue) hostUserDetailOverdue.textContent = user.overdueCount.toString();
  if (hostUserDetailMembership) hostUserDetailMembership.textContent = user.membership;

  if (hostUserBorrowedTbody) {
    hostUserBorrowedTbody.innerHTML = "";
    if (user.borrowedBooks.length === 0) {
      hostUserBorrowedTbody.innerHTML = `
        <tr>
          <td colspan="5" class="empty-state">No recent borrowed books for this user.</td>
        </tr>
      `;
    } else {
      user.borrowedBooks.forEach(book => {
        const row = document.createElement("tr");
        if (book.status === "Overdue") {
          row.classList.add("host-borrowed-row-overdue");
        }
        const isOverdue = book.status === "Overdue";
        const rowBadgeClass = isOverdue ? "badge-overdue" : "badge-available";
        row.innerHTML = `
          <td>${escapeHTML(book.title)}</td>
          <td>${escapeHTML(book.bookId)}</td>
          <td>${escapeHTML(book.issueDate)}</td>
          <td>${escapeHTML(book.returnBy)}</td>
          <td><span class="badge ${rowBadgeClass}">${escapeHTML(book.status)}</span></td>
        `;
        hostUserBorrowedTbody.appendChild(row);
      });
    }
  }
}


// ================= 4. DASHBOARD VIEW CONTROLLER =================

function getStudentHistory() {
  const users = store.getUsers();
  const student = users.find(u => u.name === getActiveStudentName());
  if (!student) return [];
  
  const books = store.getBooks();
  const activeBooks = student.borrowedBooks || [];
  
  let history = [];
  
  // 1. Add active issued books
  activeBooks.forEach(b => {
    const bookData = books.find(bk => bk.id === b.bookId) || {};
    history.push({
      bookId: b.bookId,
      bookTitle: b.title,
      author: bookData.author || "Unknown",
      issueDate: b.issueDate,
      returnDate: b.returnBy,
      status: b.status
    });
  });
  
  // 2. Add returned transactions
  const transactions = store.getTransactions();
  const userReturnedTx = transactions.filter(t => t.studentName === getActiveStudentName() && t.status === "Returned");
  userReturnedTx.forEach(tx => {
    const bookData = books.find(bk => bk.id === tx.bookId) || {};
    history.push({
      bookId: tx.bookId,
      bookTitle: tx.bookTitle,
      author: bookData.author || "Unknown",
      issueDate: tx.issueDate,
      returnDate: tx.returnDate,
      status: "Returned"
    });
  });
  
  // 3. Add static historical returned books
  staticReturnedBooks.forEach((b, idx) => {
    history.push({
      bookId: `BK-10${20 + idx}`, // generate consistent fake IDs for static items
      bookTitle: b.title,
      author: b.author || "Unknown",
      issueDate: b.issueDate,
      returnDate: b.returnDate,
      status: b.status
    });
  });
  
  return history;
}

function renderDashboardTable() {
  const currentRole = sessionStorage.getItem("lms_role") || "student";
  let recentTransactions = [];
  const users = store.getUsers();

  if (currentRole === "student") {
    const fullHistory = getStudentHistory();
    recentTransactions = fullHistory.slice(0, 4);
  } else {
    const transactions = store.getTransactions();
    recentTransactions = transactions.slice(0, 4);
  }

  // Dynamically update the table headers based on role
  const recentTable = document.getElementById("dashboard-recent-table");
  const thead = recentTable ? recentTable.querySelector("thead") : null;
  if (thead) {
    if (currentRole === "host") {
      thead.innerHTML = `
        <tr>
          <th>Book Name</th>
          <th>Student Name</th>
          <th>Library UID</th>
          <th>Issue Date</th>
          <th>Return Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      `;
    } else {
      thead.innerHTML = `
        <tr>
          <th>Book Details</th>
          <th>Issued On</th>
          <th>Due / Returned Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      `;
    }
  }

  dashboardRecentTbody.innerHTML = "";

  if (recentTransactions.length === 0) {
    const colSpanVal = currentRole === "host" ? 7 : 5;
    dashboardRecentTbody.innerHTML = `
      <tr>
        <td colspan="${colSpanVal}" class="empty-state">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <p>No recent issued books found</p>
        </td>
      </tr>
    `;
    return;
  }

  // Format display dates helper
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d)) return dateStr;
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    } catch (err) {
      return dateStr;
    }
  };

  // Render recent issued books
  recentTransactions.forEach(tx => {
    const row = document.createElement("tr");
    
    if (currentRole === "student") {
      let displayStatus = tx.status || "Issued";
      
      const displayIssue = formatDate(tx.issueDate);
      const displayReturn = formatDate(tx.returnDate);
      
      if (displayStatus === "Overdue") {
        row.classList.add("ma-row-alert");
        row.innerHTML = `
          <td>
            <strong>${escapeHTML(tx.bookTitle)}</strong>
            <span class="ma-title-subtext">Author: ${escapeHTML(tx.author)}</span>
          </td>
          <td>${escapeHTML(displayIssue)}</td>
          <td><span class="ma-alert-tag">${escapeHTML(displayReturn)}</span></td>
          <td><span class="ma-alert-tag">Overdue</span></td>
          <td><button class="ma-action-button ma-button-locked" onclick="handleRenewalLockedClick()">Renewal Locked</button></td>
        `;
      } else if (displayStatus === "Due Soon" || displayStatus === "Borrowed" || displayStatus === "Issued") {
        row.innerHTML = `
          <td>
            <strong>${escapeHTML(tx.bookTitle)}</strong>
            <span class="ma-title-subtext">Author: ${escapeHTML(tx.author)}</span>
          </td>
          <td>${escapeHTML(displayIssue)}</td>
          <td><strong>${escapeHTML(displayReturn)}</strong></td>
          <td><span class="ma-status-active">Borrowed</span></td>
          <td><button class="ma-action-button" onclick="openRenewalDialog('${escapeHTML(tx.bookId)}')">Request Renewal</button></td>
        `;
      } else {
        const isLate = displayStatus === "Returned Late";
        const statusClass = isLate ? "ma-status-late" : "ma-status-success";
        const returnVal = isLate ? `<span class="ma-alert-tag">${escapeHTML(displayReturn)}</span>` : escapeHTML(displayReturn);
        
        row.innerHTML = `
          <td>
            <strong>${escapeHTML(tx.bookTitle)}</strong>
            <span class="ma-title-subtext">Author: ${escapeHTML(tx.author)}</span>
          </td>
          <td>${escapeHTML(displayIssue)}</td>
          <td>${returnVal}</td>
          <td><span class="${statusClass}">${isLate ? 'Returned Late' : 'Returned On Time'}</span></td>
          <td>—</td>
        `;
      }
    } else {
      // Admin/Librarian (Host) View - Matches Library Issued Book History format
      const matchedUser = users.find(u => u.name && tx.studentName && u.name.toLowerCase() === tx.studentName.toLowerCase());
      const libraryUid = matchedUser ? matchedUser.id : "LIB-9B-2039";
      
      const isReturned = tx.status === "Returned";
      let statusBadge = "";
      let actionCell = "—";
      
      if (isReturned) {
        statusBadge = `<span class="ma-status-success">Returned On Time</span>`;
      } else {
        const today = new Date();
        const dueDate = new Date(tx.returnDate);
        if (dueDate < today) {
          statusBadge = `<span class="ma-alert-tag">Overdue</span>`;
        } else {
          statusBadge = `<span class="ma-status-active">Borrowed</span>`;
        }
        actionCell = `<button class="ma-action-button" onclick="sendReminder('${escapeHTML(tx.bookTitle)}', '${escapeHTML(tx.studentName)}')">Send Reminder</button>`;
      }
      
      row.innerHTML = `
        <td><strong>${escapeHTML(tx.bookTitle)}</strong> <span class="text-muted" style="font-size:0.8rem;">(${escapeHTML(tx.bookId)})</span></td>
        <td>${escapeHTML(tx.studentName)}</td>
        <td><code>${escapeHTML(libraryUid)}</code></td>
        <td>${escapeHTML(formatDate(tx.issueDate))}</td>
        <td>${escapeHTML(formatDate(tx.returnDate))}</td>
        <td>${statusBadge}</td>
        <td>${actionCell}</td>
      `;
    }
    dashboardRecentTbody.appendChild(row);
  });
}

if (dashboardSearch) {
  dashboardSearch.addEventListener("input", renderDashboardTable);
}


// ================= 5. BOOKS CRUD & DIRECT VIEW =================

function getBookCover(book) {
  if (book.coverUrl && book.coverUrl.trim() !== "") {
    return book.coverUrl;
  }
  switch (book.category) {
    case "Fiction":
      return "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&q=80&w=400";
    case "Science":
      return "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=400";
    case "History":
      return "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=400";
    case "Technology":
      return "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400";
    case "Biography":
      return "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&q=80&w=400";
    default:
      return "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=400";
  }
}

function showIssuedBookDetails(bookId) {
  const transactions = store.getTransactions();
  const activeTx = transactions.find(tx => tx.bookId === bookId && tx.status === "Issued");
  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d)) return dateStr;
      return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
    } catch (err) {
      return dateStr;
    }
  };

  if (activeTx) {
    showCustomAlert(
      `Issued To: ${activeTx.studentName}\nExpected Return: ${formatDate(activeTx.returnDate)}`,
      `Borrower Details: ${activeTx.bookTitle}`,
      "📖"
    );
  } else {
    // Fallback: search users' active borrowed list
    const users = store.getUsers();
    let borrowerName = "";
    let returnDateStr = "";
    users.forEach(u => {
      if (u.borrowedBooks) {
        const found = u.borrowedBooks.find(b => b.bookId === bookId && (b.status === "Borrowed" || b.status === "Overdue" || b.status === "Due Soon"));
        if (found) {
          borrowerName = u.name;
          returnDateStr = formatDate(found.returnBy);
        }
      }
    });

    if (borrowerName) {
      showCustomAlert(
        `Issued To: ${borrowerName}\nExpected Return: ${returnDateStr}`,
        `Borrower Details`,
        "📖"
      );
    } else {
      showCustomAlert(`This book is marked as Issued, but no active borrower record was found.`, "Record Not Found", "⚠️");
    }
  }
}
window.showIssuedBookDetails = showIssuedBookDetails;

function renderBooksTable() {
  const books = store.getBooks();
  const searchVal = bookSearch.value.trim().toLowerCase();
  const filterVal = bookFilterStatus.value;

  const filtered = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchVal) ||
                          book.author.toLowerCase().includes(searchVal) ||
                          book.id.toLowerCase().includes(searchVal) ||
                          book.category.toLowerCase().includes(searchVal);
    
    const matchesFilter = filterVal === "all" || book.status === filterVal;
    
    return matchesSearch && matchesFilter;
  });

  booksGrid.innerHTML = "";

  if (filtered.length === 0) {
    booksGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
        <p>No books found. Try adjusting filters or add a new book.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(book => {
    const card = document.createElement("div");
    card.className = "book-card";
    if (selectedBooks.has(book.id)) {
      card.classList.add("book-card-selected");
    }
    const badgeClass = book.status === "Available" ? "badge-available" : "badge-issued";
    const coverUrl = getBookCover(book);
    
    const currentRole = sessionStorage.getItem("lms_role") || "student";
    const actionButton = currentRole === "host"
      ? (book.status === "Available"
          ? `<button class="btn btn-secondary btn-sm" onclick="openIssueModal('${escapeHTML(book.id)}')">Issue</button>`
          : `<span class="text-muted" style="font-size:0.8rem; font-weight:600; padding:0 0.5rem;">Issued</span>`)
      : `<span class="text-muted" style="font-size:0.8rem; font-weight:600; padding:0 0.5rem;">${book.status === "Available" ? "Available" : "Issued"}</span>`;

    const selectCheckbox = `<div class="book-select-checkbox" onclick="toggleBookSelection('${escapeHTML(book.id)}', event)">
        <div class="checkbox-circle ${selectedBooks.has(book.id) ? 'checked' : ''}"></div>
      </div>`;

    let actionsHtml = "";
    if (currentRole === "host") {
      actionsHtml = `
        <div class="book-actions">
          ${actionButton}
          <button class="btn btn-secondary btn-sm" onclick="openEditBookModal('${escapeHTML(book.id)}')">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteBook('${escapeHTML(book.id)}')">Delete</button>
        </div>
      `;
    }

    card.innerHTML = `
      ${selectCheckbox}
      <div class="book-cover-wrapper">
        <img class="book-cover" src="${escapeHTML(coverUrl)}" alt="${escapeHTML(book.title)} Cover">
      </div>
      <div class="book-details">
        <span class="book-category">${escapeHTML(book.category)}</span>
        <h3 class="book-title">${escapeHTML(book.title)}</h3>
        <p class="book-author">by ${escapeHTML(book.author)}</p>
        <div class="book-meta-footer" style="display: flex; justify-content: space-between; align-items: center; margin-top: 0.5rem; width: 100%;">
          <span class="book-id" style="margin: 0; font-size: 0.75rem;">${escapeHTML(book.id)}</span>
          <span class="badge ${badgeClass}">${book.status}</span>
        </div>
      </div>
      ${actionsHtml}
    `;
    card.addEventListener("click", (e) => {
      if (!e.target.closest(".btn") && !e.target.closest(".book-actions") && !e.target.closest(".book-select-checkbox")) {
        if (book.status === "Issued") {
          showIssuedBookDetails(book.id);
        } else {
          toggleBookSelection(book.id);
        }
      }
    });
    booksGrid.appendChild(card);
  });

  // Enable/disable main books issue button
  if (booksIssueBtn) {
    booksIssueBtn.disabled = selectedBooks.size === 0;
  }
}

// Search and filter listeners
bookSearch.addEventListener("input", renderBooksTable);
bookFilterStatus.addEventListener("change", renderBooksTable);

// Add / Edit Dialog Controls
function openAddBookModal() {
  bookDialogTitle.textContent = "Add New Book";
  bookForm.reset();
  bookActionMode.value = "add";
  document.getElementById("book-id").removeAttribute("disabled");
  bookDialogError.classList.add("hidden");
  bookDialog.showModal();
}

function openEditBookModal(bookId) {
  const books = store.getBooks();
  const book = books.find(b => b.id === bookId);
  
  if (!book) return;
  
  bookDialogTitle.textContent = "Edit Book";
  bookActionMode.value = "edit";
  bookOriginalId.value = book.id;
  
  document.getElementById("book-id").value = book.id;
  document.getElementById("book-id").setAttribute("disabled", "true"); // Prevent modifying primary ID while editing
  document.getElementById("book-title").value = book.title;
  document.getElementById("book-author").value = book.author;
  document.getElementById("book-category").value = book.category;
  document.getElementById("book-cover-url").value = book.coverUrl || "";
  
  bookDialogError.classList.add("hidden");
  bookDialog.showModal();
}

// Delete Book Operation
window.deleteBook = async function(bookId) {
  const books = store.getBooks();
  const bookIndex = books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) return;
  
  const book = books[bookIndex];
  
  // Guard check: cannot delete an issued book
  if (book.status === "Issued") {
    showCustomAlert(`Cannot delete "${book.title}" because it is currently issued to a student. Return the book first.`, "Delete Blocked", "❌");
    return;
  }
  
  const deleteDialog = document.getElementById("delete-confirm-dialog");
  const deleteMessage = document.getElementById("delete-confirm-message");
  const deleteBtn = document.getElementById("delete-confirm-btn");
  
  if (deleteDialog && deleteMessage && deleteBtn) {
    deleteMessage.textContent = `Are you sure want to delete "${book.title}" from the library?`;
    
    // Reset click listener
    const newDeleteBtn = deleteBtn.cloneNode(true);
    deleteBtn.parentNode.replaceChild(newDeleteBtn, deleteBtn);
    
    newDeleteBtn.addEventListener("click", async () => {
      const currentBooks = store.getBooks();
      const currentIdx = currentBooks.findIndex(b => b.id === bookId);
      if (currentIdx !== -1) {
        currentBooks.splice(currentIdx, 1);
        await store.saveBooks(currentBooks);
        await store.syncFromBackend();
        updateStats();
        renderAll();
      }
      deleteDialog.close();
    });
    
    deleteDialog.showModal();
  }
};

// Hook window-level triggers for HTML buttons
if (addBookBtn) addBookBtn.addEventListener("click", openAddBookModal);
window.openEditBookModal = openEditBookModal;

// Save Book Form Submit handler
bookForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const mode = bookActionMode.value;
  const id = document.getElementById("book-id").value.trim().toUpperCase();
  const title = document.getElementById("book-title").value.trim();
  const author = document.getElementById("book-author").value.trim();
  const category = document.getElementById("book-category").value;
  const coverUrl = document.getElementById("book-cover-url").value.trim();
  
  const books = store.getBooks();
  
  if (mode === "add") {
    // Check duplicate ID
    const exists = books.some(b => b.id.toUpperCase() === id);
    if (exists) {
      bookDialogError.textContent = `A book with ID "${id}" already exists. Please choose a unique ID.`;
      bookDialogError.classList.remove("hidden");
      document.getElementById("book-id").focus();
      return;
    }
    
    // Insert new book
    books.push({
      id: id,
      title: title,
      author: author,
      category: category,
      status: "Available",
      coverUrl: coverUrl
    });

    // Notify all student users in store
    const users = store.getUsers();
    users.forEach(u => {
      if (!u.notifications) u.notifications = [];
      u.notifications.unshift(`📖 New Book added: '${title}' by ${author} is now available in your library!`);
    });
    await store.saveUsers(users);
    sessionStorage.removeItem("lms_notifications_dismissed");
  } else {
    // Edit mode
    const origId = bookOriginalId.value;
    const targetBook = books.find(b => b.id === origId);
    if (targetBook) {
      targetBook.title = title;
      targetBook.author = author;
      targetBook.category = category;
      targetBook.coverUrl = coverUrl;
    }
  }
  
  await store.saveBooks(books);
  await store.syncFromBackend();
  bookDialog.close();
  
  if (mode === "add") {
    showCustomAlert("Congratulation! The new book has been added to the library.", "Book Added", "🎉");
  }
  
  updateStats();
  renderAll();
});


// ================= 6. BOOK ISSUING ENGINE =================

function toggleBookSelection(bookId, event) {
  if (event) event.stopPropagation();
  
  const books = store.getBooks();
  const book = books.find(b => b.id === bookId);
  if (book && book.status !== "Available") {
    showCustomAlert("You cannot select this book as it has already been issued. Please choose from the available books.", "Book Already Issued", "⚠️");
    return;
  }
  
  if (selectedBooks.has(bookId)) {
    selectedBooks.delete(bookId);
  } else {
    const currentRole = sessionStorage.getItem("lms_role") || "student";
    const users = store.getUsers();
    const student = users.find(u => u.name === getActiveStudentName());
    
    let currentlyIssuedCount = 0;
    if (currentRole === "student" && student) {
      currentlyIssuedCount = (student.borrowedBooks || []).filter(b => b.status === "Due Soon" || b.status === "Overdue" || b.status === "Borrowed").length;
    }
    
    if (currentlyIssuedCount + selectedBooks.size >= 5) {
      showCustomAlert("You have reached your limit. Please return few books to take new books", "Limit Reached", "⚠️");
      return;
    }
    
    selectedBooks.add(bookId);
  }
  
  // Update Issue Books button label
  if (booksIssueBtn) {
    const count = selectedBooks.size;
    booksIssueBtn.textContent = count > 1 ? `Issue Books (${count})` : "Issue Books";
    booksIssueBtn.disabled = count === 0;
  }
  
  renderBooksTable();
}

window.toggleBookSelection = toggleBookSelection;

function openIssueModal(preselectedBookId = "") {
  const books = store.getBooks();
  const availableBooks = books.filter(b => b.status === "Available");
  
  const issueBookDisplay = document.getElementById("issue-book-display");
  const issueBookLabel = document.getElementById("issue-book-label");
  if (issueBookLabel) {
    issueBookLabel.textContent = "Select Available Book";
  }
  if (issueBookDisplay) {
    issueBookDisplay.classList.add("hidden");
  }
  if (issueBookSelect) {
    issueBookSelect.classList.remove("hidden");
  }

  issueBookSelect.innerHTML = "";
  issueDialogError.classList.add("hidden");
  issueForm.reset();

  // Clear batch issue data
  issueForm.dataset.selectedBooksJson = "";
  issueBookSelect.disabled = false;

  // Prepopulate student name if student is logged in
  const currentRole = sessionStorage.getItem("lms_role") || "student";
  const studentNameInput = document.getElementById("issue-student-name");
  if (currentRole === "student") {
    if (studentNameInput) {
      studentNameInput.value = getActiveStudentName();
      studentNameInput.setAttribute("readonly", "true");
    }
  } else {
    if (studentNameInput) {
      studentNameInput.value = "";
      studentNameInput.removeAttribute("readonly");
    }
  }

  // Populate selection
  if (availableBooks.length === 0) {
    issueBookSelect.innerHTML = `<option value="">No books available to issue</option>`;
  } else {
    issueBookSelect.innerHTML = `<option value="">Select an available book...</option>`;
    availableBooks.forEach(b => {
      const option = document.createElement("option");
      option.value = b.id;
      option.textContent = `${b.title} (${b.id}) - by ${b.author}`;
      if (b.id === preselectedBookId) {
        option.setAttribute("selected", "true");
      }
      issueBookSelect.appendChild(option);
    });
    
    // Explicitly set value in DOM select
    if (preselectedBookId) {
      issueBookSelect.value = preselectedBookId;
    }
  }

  // Pre-populate issue date with today
  issueDateInput.valueAsDate = new Date();
  
  // Set default return date to 14 days later
  const twoWeeksLater = new Date();
  twoWeeksLater.setDate(twoWeeksLater.getDate() + 14);
  document.getElementById("issue-return-date").valueAsDate = twoWeeksLater;
  
  issueDialog.showModal();
}

window.openIssueModal = openIssueModal;

function openIssueSelectedBooksModal() {
  const selectedBookIds = Array.from(selectedBooks);
  if (selectedBookIds.length < 1) return; // Allow single or multi issue via the main cta
  
  const issueDialog = document.getElementById("issue-dialog");
  const issueBookSelect = document.getElementById("issue-book-select");
  const issueBookDisplay = document.getElementById("issue-book-display");
  const issueBookLabel = document.getElementById("issue-book-label");
  const issueForm = document.getElementById("issue-form");
  const issueDialogError = document.getElementById("issue-dialog-error");
  const issueDateInput = document.getElementById("issue-date");
  
  if (issueForm) {
    issueForm.reset();
  }
  
  // Store selected books in a data attribute for submission
  issueForm.dataset.selectedBooksJson = JSON.stringify(selectedBookIds);
  
  if (issueBookLabel) {
    issueBookLabel.textContent = "Selected Book";
  }
  
  const books = store.getBooks();
  const selectedTitles = selectedBookIds
    .map(id => {
      const b = books.find(bk => bk.id === id);
      return b ? `${b.title} (${b.id})` : id;
    })
    .join(", ");
  
  if (issueBookDisplay) {
    issueBookDisplay.value = selectedTitles;
    issueBookDisplay.classList.remove("hidden");
  }
  if (issueBookSelect) {
    issueBookSelect.classList.add("hidden");
  }

  issueDialogError.classList.add("hidden");

  // Prepopulate student name if student is logged in
  const currentRole = sessionStorage.getItem("lms_role") || "student";
  const studentNameInput = document.getElementById("issue-student-name");
  if (currentRole === "student") {
    if (studentNameInput) {
      studentNameInput.value = getActiveStudentName();
      studentNameInput.setAttribute("readonly", "true");
    }
  } else {
    if (studentNameInput) {
      studentNameInput.value = "";
      studentNameInput.removeAttribute("readonly");
    }
  }
  
  // Pre-populate issue date with today
  issueDateInput.valueAsDate = new Date();
  
  // Set default return date to 14 days later
  const twoWeeksLater = new Date();
  twoWeeksLater.setDate(twoWeeksLater.getDate() + 14);
  document.getElementById("issue-return-date").valueAsDate = twoWeeksLater;
  
  issueDialog.showModal();
}

window.openIssueSelectedBooksModal = openIssueSelectedBooksModal;

// Student Issue Book buttons
if (booksIssueBtn) {
  booksIssueBtn.addEventListener("click", () => {
    if (selectedBooks.size >= 1) {
      openIssueSelectedBooksModal();
    }
  });
}

// Submit Issue Form logic
async function handleIssueFormSubmit(e) {
  e.preventDefault();
  
  const studentName = document.getElementById("issue-student-name").value.trim();
  const issueDate = document.getElementById("issue-date").value;
  const returnDate = document.getElementById("issue-return-date").value;
  
  // Check if this is a batch issue (multiple books)
  const selectedBooksJson = issueForm.dataset.selectedBooksJson;
  let bookIds = [];
  
  if (selectedBooksJson) {
    try {
      bookIds = JSON.parse(selectedBooksJson);
    } catch (e) {
      issueDialogError.textContent = "Error processing selected books.";
      issueDialogError.classList.remove("hidden");
      return;
    }
  } else {
    const bookId = issueBookSelect ? issueBookSelect.value : "";
    if (!bookId) {
      issueDialogError.textContent = "Please select a valid book to issue.";
      issueDialogError.classList.remove("hidden");
      return;
    }
    bookIds = [bookId];
  }
  
  if (!studentName) {
    issueDialogError.textContent = "Please enter a student name.";
    issueDialogError.classList.remove("hidden");
    return;
  }
  
  // Validate return date is after or equal to issue date
  if (new Date(returnDate) < new Date(issueDate)) {
    issueDialogError.textContent = "Expected return date cannot be before the issue date.";
    issueDialogError.classList.remove("hidden");
    document.getElementById("issue-return-date").focus();
    return;
  }
  
  const books = store.getBooks();
  const transactions = store.getTransactions();
  const users = store.getUsers();
  let issuedCount = 0;
  
  // Find matching user by name or the active session profile
  const matchedUser = users.find(u => u.name.toLowerCase() === studentName.toLowerCase())
    || getCurrentSessionProfile();

  if (matchedUser) {
    if (sessionStorage.getItem("lms_role") === "student") {
      applyStudentSessionProfile(matchedUser);
    } else {
      applySelectedStudentSessionProfile(matchedUser);
    }
  }
  
  if (matchedUser) {
    const activeIssued = (matchedUser.borrowedBooks || []).filter(b => b.status === "Due Soon" || b.status === "Overdue" || b.status === "Borrowed").length;
    if (activeIssued + bookIds.length > 5) {
      issueDialogError.textContent = "You have reached your limit. Please return few books to take new books";
      issueDialogError.classList.remove("hidden");
      showCustomAlert("You have reached your limit. Please return few books to take new books", "Limit Reached", "⚠️");
      return;
    }
  }
  
  bookIds.forEach(bookId => {
    const targetBook = books.find(b => b.id === bookId);
    
    if (!targetBook || targetBook.status !== "Available") {
      console.warn(`Book ${bookId} is not available, skipping.`);
      return;
    }
    
    // Update Book status
    targetBook.status = "Issued";
    
    // Add Transaction
    const newTx = {
      transactionId: "TX-" + Date.now() + "-" + issuedCount,
      bookId: targetBook.id,
      bookTitle: targetBook.title,
      studentName: studentName,
      issueDate: issueDate,
      returnDate: returnDate,
      status: "Issued"
    };
    transactions.unshift(newTx);
    
    // If user matched, add book to their borrowed list
    if (matchedUser) {
      if (!matchedUser.borrowedBooks) {
        matchedUser.borrowedBooks = [];
      }
      if (typeof matchedUser.borrowedCount !== "number") {
        matchedUser.borrowedCount = 0;
      }
      if (typeof matchedUser.overdueCount !== "number") {
        matchedUser.overdueCount = 0;
      }
      const borrowedBook = {
        title: targetBook.title,
        bookId: targetBook.id,
        issueDate: issueDate,
        returnBy: returnDate,
        status: new Date(returnDate) < new Date() ? "Overdue" : "Due Soon"
      };
      
      // Add to borrowed books if not already there
      if (!matchedUser.borrowedBooks.some(b => b.bookId === targetBook.id)) {
        matchedUser.borrowedBooks.push(borrowedBook);
        matchedUser.borrowedCount++;
        
        // Check if overdue
        if (borrowedBook.status === "Overdue") {
          matchedUser.overdueCount++;
        }
      }
    }
    
    issuedCount++;
  });
  
  // Flush user change immediately so dashboard can render updated state.
  if (matchedUser) {
    localStorage.setItem("lms_users_v8", JSON.stringify(users));
  }

  // Save all locally and push to Firebase; do not reload from backend here.
  await store.saveBooks(books);
  await store.saveTransactions(transactions);
  if (matchedUser) {
    await store.saveUsers(users);
  }

  if (matchedUser) {
    const refreshedUsers = store.getUsers();
    const refreshedMatch = refreshedUsers.find(u => u.id === matchedUser.id || (u.email && matchedUser.email && u.email.toLowerCase() === matchedUser.email.toLowerCase()) || (u.name && matchedUser.name && u.name.toLowerCase() === matchedUser.name.toLowerCase()));
    if (refreshedMatch) {
      if (sessionStorage.getItem("lms_role") === "student") {
        applyStudentSessionProfile(refreshedMatch);
      } else {
        applySelectedStudentSessionProfile(refreshedMatch);
      }
    }
  }
  
  // Clear batch issue data
  issueForm.dataset.selectedBooksJson = "";
  issueBookSelect.disabled = false;
  
  // Clear selected books if batch issue
  if (selectedBooksJson) {
    selectedBooks.clear();
  }
  
  issueDialog.close();
  
  // Show success message
  const currentRole = sessionStorage.getItem("lms_role") || "student";
  if (currentRole === "student") {
    showCustomAlert(`Congratulation this book has been issued in your name.`, "Success", "🎉");
  } else if (matchedUser) {
    showCustomAlert(`Congratulation this book has been issued to ${matchedUser.name}.`, "Success", "🎉");
  } else {
    showCustomAlert(`Congratulation this book has been issued to ${studentName}.`, "Success", "🎉");
  }
  
  // Notify and update
  updateStats();
  renderAll();
  
  // Redirect to Issued section to show results
  switchSection("issued");
}

window.handleIssueFormSubmit = handleIssueFormSubmit;


// ================= 7. ISSUED BOOKS / TRANSACTION VIEW =================

function renderIssuedTable() {
  if (!issuedTbody) return;
  const transactions = store.getTransactions();
  const searchVal = issuedSearch ? issuedSearch.value.trim().toLowerCase() : "";

  const filtered = transactions.filter(tx => {
    return tx.studentName.toLowerCase().includes(searchVal) ||
           tx.bookTitle.toLowerCase().includes(searchVal) ||
           tx.bookId.toLowerCase().includes(searchVal);
  });

  issuedTbody.innerHTML = "";

  if (filtered.length === 0) {
    issuedTbody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
          </svg>
          <p>No active issued books found matching search.</p>
        </td>
      </tr>
    `;
    return;
  }

  filtered.forEach(tx => {
    const row = document.createElement("tr");
    const isIssued = tx.status === "Issued";
    const badgeClass = isIssued ? "badge-issued" : "badge-available";
    const displayStatus = isIssued ? "Issued" : "Returned";
    
    const actionCell = isIssued 
      ? `<button class="btn btn-secondary btn-sm" onclick="returnBook('${escapeHTML(tx.transactionId)}')">Return Book</button>`
      : `<span class="text-muted" style="font-size:0.8rem;">Returned</span>`;

    row.innerHTML = `
      <td><strong>${escapeHTML(tx.studentName)}</strong></td>
      <td>${escapeHTML(tx.bookTitle)} <span class="text-muted" style="font-size:0.8rem;">(${escapeHTML(tx.bookId)})</span></td>
      <td>${escapeHTML(tx.issueDate)}</td>
      <td>${escapeHTML(tx.returnDate)}</td>
      <td><span class="badge ${badgeClass}">${displayStatus}</span></td>
      <td class="text-right">
        ${actionCell}
      </td>
    `;
    issuedTbody.appendChild(row);
  });
}

if (issuedSearch) {
  issuedSearch.addEventListener("input", renderIssuedTable);
}

if (hostUserBackBtn) {
  hostUserBackBtn.addEventListener("click", showHostUsersList);
}

// Return book action execution
window.returnBook = async function(txId) {
  const transactions = store.getTransactions();
  const tx = transactions.find(t => t.transactionId === txId);
  
  if (!tx || tx.status !== "Issued") return;
  
  const books = store.getBooks();
  const book = books.find(b => b.id === tx.bookId);
  
  if (confirm(`Confirm return of "${tx.bookTitle}" from student "${tx.studentName}"?`)) {
    // Update Transaction
    tx.status = "Returned";
    
    // Update Book status
    if (book) {
      book.status = "Available";
    }
    
    await store.saveBooks(books);
    await store.saveTransactions(transactions);
    await store.syncFromBackend();
    
    updateStats();
    renderAll();
  }
};

// ================= E-BOOK PORTAL FUNCTIONS =================

let currentEbookPage = 15;
let ebookBookmarks = [5, 12, 15];

function resizeDrawingCanvas() {
  const portal = document.getElementById("ebook-portal");
  const drawingCanvas = document.getElementById("drawingCanvas");
  if (!drawingCanvas) return;

  const ratio = window.devicePixelRatio || 1;
  let width = window.innerWidth;
  let height = window.innerHeight;

  if (portal) {
    const rect = portal.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      width = rect.width;
      height = rect.height;
    }
  }

  drawingCanvas.width = Math.floor(width * ratio);
  drawingCanvas.height = Math.floor(height * ratio);
  drawingCanvas.style.width = width + "px";
  drawingCanvas.style.height = height + "px";
  drawingCanvas.style.position = "absolute";
  drawingCanvas.style.top = "0";
  drawingCanvas.style.left = "0";
  drawingCanvas.style.zIndex = "1000";

  const ctx = drawingCanvas.getContext("2d");
  if (ctx) ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}



// ================= 8. CLOSE MODALS LOGIC =================

// Close trigger buttons via attributes
const closeDialogButtons = document.querySelectorAll("[data-close-dialog]");
closeDialogButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-close-dialog");
    const dialog = document.getElementById(targetId);
    if (dialog) dialog.close();
  });
});

// Click outside standard modal backdrop listener (native light dismiss polyfill)
window.addEventListener("click", (e) => {
  if (e.target.tagName === "DIALOG") {
    e.target.close();
  }
});


// ================= 9. HTML HELPER FUNCTIONS =================

function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function showCustomAlert(message, title = "Attention", icon = "⚠️") {
  const dialog = document.getElementById("custom-alert-dialog");
  const msgEl = document.getElementById("custom-alert-message");
  const titleEl = document.getElementById("custom-alert-title");
  const iconEl = document.getElementById("custom-alert-icon");
  
  if (dialog && msgEl) {
    msgEl.textContent = message;
    if (titleEl) titleEl.textContent = title;
    if (iconEl) iconEl.textContent = icon;
    dialog.showModal();
  } else {
    alert(message);
  }
}

window.showCustomAlert = showCustomAlert;


// Automatically update return date when issue date is changed
function handleIssueDateChange() {
  const issueDateInput = document.getElementById("issue-date");
  const returnDateInput = document.getElementById("issue-return-date");
  if (issueDateInput && returnDateInput) {
    const selectedDate = issueDateInput.valueAsDate;
    if (selectedDate) {
      const twoWeeksLater = new Date(selectedDate);
      twoWeeksLater.setDate(twoWeeksLater.getDate() + 14);
      returnDateInput.valueAsDate = twoWeeksLater;
    }
  }
}

window.handleIssueDateChange = handleIssueDateChange;

document.addEventListener("DOMContentLoaded", () => {
  const issueDateInput = document.getElementById("issue-date");
  if (issueDateInput) {
    issueDateInput.addEventListener("change", handleIssueDateChange);
    issueDateInput.addEventListener("input", handleIssueDateChange);
  }
  
  // Notification Clear logic
  const clearBtn = document.getElementById("notif-clear-btn");
  
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      const notifList = document.getElementById("notif-list");
      const notifBadge = document.getElementById("notif-badge");
      if (notifList) {
        notifList.innerHTML = `<li class="notif-empty" style="padding: 24px; text-align: center; color: var(--text-medium); opacity: 0.6;">No notifications today.</li>`;
      }
      if (notifBadge) {
        notifBadge.classList.add("hidden");
      }
      
      const currentRole = sessionStorage.getItem("lms_role") || "student";
      if (currentRole === "student") {
        const users = store.getUsers();
        const matchedUser = users.find(u => u.name === getActiveStudentName());
        if (matchedUser) {
          matchedUser.notifications = [];
          store.saveUsers(users);
        }
      } else {
        // Clear host notifications
        sessionStorage.setItem("host_notifications", "[]");
      }
    });
  }
  
  updateNotifications();
});

function updateNotifications() {
  const currentRole = sessionStorage.getItem("lms_role") || "student";
  const users = store.getUsers();
  const notifList = document.getElementById("notif-list");
  const notifBadge = document.getElementById("notif-badge");
  
  if (!notifList) return;
  notifList.innerHTML = "";
  
  let notifications = [];
  
  // New book announcement
  notifications.push({
    text: "📖 New Book added: 'Discrete Mathematics' is now available in the library!"
  });
  if (currentRole === "student") {
    const matchedUser = users.find(u => u.name === getActiveStudentName());
    if (matchedUser && matchedUser.borrowedBooks) {
      matchedUser.borrowedBooks.forEach(b => {
        const returnDate = new Date(b.returnBy);
        const today = new Date();
        const diffTime = returnDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 0) {
          notifications.push({
            text: `⚠️ Overdue Alert: Your borrowed book '${b.title}' was due on ${b.returnBy}. Please return it immediately.`
          });
        } else if (diffDays <= 7) {
          notifications.push({
            text: `⏳ Due Soon: '${b.title}' is due in ${diffDays} day(s) on ${b.returnBy}.`
          });
        }
      });
    }

    // Add reminders sent by the librarian/host
    if (matchedUser && matchedUser.notifications) {
      matchedUser.notifications.forEach(nText => {
        notifications.push({ text: nText });
      });
    }
  } else if (currentRole === "host") {
    // Add student request book notifications
    const hostNotifs = JSON.parse(sessionStorage.getItem("host_notifications") || "[]");
    hostNotifs.forEach(nText => {
      notifications.push({ text: nText });
    });
  }
  
  if (notifications.length === 0) {
    notifList.innerHTML = `<li class="notif-empty" style="padding: 32px; text-align: center; color: var(--text-medium); opacity: 0.6; font-size: 1rem; border: 1px dashed rgba(255,255,255,0.1); border-radius: 8px;">No notifications today.</li>`;
    if (notifBadge) notifBadge.classList.add("hidden");
  } else {
    notifications.forEach(n => {
      const li = document.createElement("li");
      li.textContent = n.text;
      li.style.padding = "18px 24px";
      li.style.background = "rgba(255, 255, 255, 0.02)";
      li.style.border = "1px solid var(--border-card)";
      li.style.borderRadius = "12px";
      li.style.color = "var(--text-medium)";
      li.style.fontSize = "0.95rem";
      li.style.lineHeight = "1.5";
      li.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.1)";
      notifList.appendChild(li);
    });
    if (notifBadge) {
      notifBadge.textContent = notifications.length;
      if (sessionStorage.getItem("lms_notifications_dismissed") === "true") {
        notifBadge.classList.add("hidden");
      } else {
        notifBadge.classList.remove("hidden");
      }
    }
  }
}

function handleRenewalLockedClick() {
  showCustomAlert(
    "You have exceeded your timeline. Please visit the librarian to return your book along with the fine amount.",
    "Renewal Locked",
    "⚠️"
  );
}

function openRenewalDialog(bookId) {
  const users = store.getUsers();
  const matchedUser = users.find(u => u.name === getActiveStudentName());
  if (!matchedUser || !matchedUser.borrowedBooks) return;
  
  const borrowedBook = matchedUser.borrowedBooks.find(b => b.bookId === bookId);
  if (!borrowedBook) return;
  
  const dialog = document.getElementById("renew-dialog");
  const bookIdInput = document.getElementById("renew-book-id");
  const bookNameInput = document.getElementById("renew-book-name");
  const currentDueInput = document.getElementById("renew-current-due");
  const dateInput = document.getElementById("renew-extend-date");
  
  if (dialog && bookIdInput && bookNameInput && currentDueInput && dateInput) {
    bookIdInput.value = bookId;
    bookNameInput.value = borrowedBook.title;
    currentDueInput.value = borrowedBook.returnBy;
    
    // Parse current due date to get standard Date object
    const dueDateObj = new Date(borrowedBook.returnBy);
    const minDateStr = dueDateObj.toISOString().split("T")[0];
    
    // Add 14 days for max range
    const maxDateObj = new Date(dueDateObj);
    maxDateObj.setDate(maxDateObj.getDate() + 14);
    const maxDateStr = maxDateObj.toISOString().split("T")[0];
    
    dateInput.setAttribute("min", minDateStr);
    dateInput.setAttribute("max", maxDateStr);
    dateInput.value = maxDateStr; // default to maximum extend range
    
    dialog.showModal();
  }
}

function handleRenewFormSubmit(e) {
  e.preventDefault();
  const bookId = document.getElementById("renew-book-id").value;
  const newDateVal = document.getElementById("renew-extend-date").value;
  
  if (!bookId || !newDateVal) return;
  
  // Format the date nicely to match "16 June 2026"
  const formattedDate = new Date(newDateVal).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
  
  // Update local storage db state
  const users = store.getUsers();
  const matchedUser = users.find(u => u.name === getActiveStudentName());
  if (matchedUser && matchedUser.borrowedBooks) {
    const borrowedBook = matchedUser.borrowedBooks.find(b => b.bookId === bookId);
    if (borrowedBook) {
      borrowedBook.returnBy = formattedDate;
      borrowedBook.status = new Date(newDateVal) < new Date() ? "Overdue" : "Due Soon";
      
      // If book status was overdue but is now updated to a future date, decrement overdue count
      if (borrowedBook.status !== "Overdue" && matchedUser.overdueCount > 0) {
        matchedUser.overdueCount--;
      }
    }
    store.saveUsers(users);
  }
  
  // Also update corresponding transaction record
  const transactions = store.getTransactions();
  const tx = transactions.find(t => t.bookId === bookId && t.studentName === getActiveStudentName() && t.status === "Issued");
  if (tx) {
    tx.returnDate = formattedDate;
    store.saveTransactions(transactions);
  }
  
  // Close dialog and show custom success alert
  document.getElementById("renew-dialog").close();
  showCustomAlert(
    `Congratulations! Your renewal request has been approved. The new expected return date is ${formattedDate}.`,
    "Renewal Approved",
    ""
  );
  
  // Refresh layout stats & panels
  updateStats();
  renderAll();
  
  // Update notifications list too since due dates changed
  updateNotifications();
}

window.handleRenewalLockedClick = handleRenewalLockedClick;
window.openRenewalDialog = openRenewalDialog;
window.handleRenewFormSubmit = handleRenewFormSubmit;

function handleRequestBookFormSubmit(e) {
  e.preventDefault();
  const title = document.getElementById("req-book-title").value.trim();
  const author = document.getElementById("req-book-author").value.trim();
  
  // Send notification to host
  const studentName = getActiveStudentName();
  const hostNotifs = JSON.parse(sessionStorage.getItem("host_notifications") || "[]");
  hostNotifs.unshift(`Student '${studentName}' requested a new book: '${title}' by ${author}.`);
  sessionStorage.setItem("host_notifications", JSON.stringify(hostNotifs));
  sessionStorage.removeItem("lms_notifications_dismissed");
  
  showCustomAlert(`Your request for "${title}" by ${author} has been successfully sent to the admin!`, "Request Sent ✓ 📚", "🎉");
  
  const form = document.getElementById("request-book-form");
  if (form) form.reset();
  const dialog = document.getElementById("request-book-dialog");
  if (dialog) dialog.close();
}

window.updateNotifications = updateNotifications;
window.handleRequestBookFormSubmit = handleRequestBookFormSubmit;

// Initialize Application
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkAuth);
} else {
  checkAuth();
}

// Quick Host Test helper (for dev/manual verification)
