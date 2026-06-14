// JavaScript Logic - Library Management System

// Default Dummy Data
const defaultBooks = [
  { id: "BK-1001", title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", status: "Available", coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1002", title: "1984", author: "George Orwell", category: "Fiction", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1003", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", status: "Available", coverUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1004", title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", status: "Available", coverUrl: "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1005", title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari", category: "History", status: "Issued", coverUrl: "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=400" },
  { id: "BK-1006", title: "Clean Code", author: "Robert C. Martin", category: "Technology", status: "Available", coverUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400" }
];

const defaultTransactions = [
  {
    transactionId: "TX-1002",
    bookId: "BK-1002",
    bookTitle: "1984",
    studentName: "Emily Watson",
    issueDate: "2026-05-15",
    returnDate: "2026-05-29",
    status: "Issued"
  },
  {
    transactionId: "TX-1005",
    bookId: "BK-1005",
    bookTitle: "Sapiens: A Brief History of Humankind",
    studentName: "Michael Chang",
    issueDate: "2026-05-20",
    returnDate: "2026-06-03",
    status: "Issued"
  }
];

// Database state wrappers
const store = {
  getBooks: () => {
    const books = localStorage.getItem("lms_books");
    if (!books) {
      localStorage.setItem("lms_books", JSON.stringify(defaultBooks));
      return defaultBooks;
    }
    return JSON.parse(books);
  },
  saveBooks: (books) => {
    localStorage.setItem("lms_books", JSON.stringify(books));
  },
  getTransactions: () => {
    const tx = localStorage.getItem("lms_issued_transactions");
    if (!tx) {
      localStorage.setItem("lms_issued_transactions", JSON.stringify(defaultTransactions));
      return defaultTransactions;
    }
    return JSON.parse(tx);
  },
  saveTransactions: (transactions) => {
    localStorage.setItem("lms_issued_transactions", JSON.stringify(transactions));
  }
};

// Application State
let currentSection = "dashboard";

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

// Trigger Buttons
const quickAddBtn = document.getElementById("quick-add-btn");
const quickIssueBtn = document.getElementById("quick-issue-btn");
const addBookBtn = document.getElementById("add-book-btn");
const issueBookBtn = document.getElementById("issue-book-btn");

// ================= 1. AUTHENTICATION & LOGIN MANAGEMENT =================

let slideshowInterval = null;
let currentSlideIndex = 0;

function startSlideshow() {
  const slides = document.querySelectorAll(".login-slideshow .slide");
  if (slides.length === 0) return;
  
  // Reset to first slide each time the login screen appears
  currentSlideIndex = 0;

  // Clear any existing timer
  if (slideshowInterval) clearInterval(slideshowInterval);
  
  // Ensure correct classes are set for starting slide
  slides.forEach((slide, idx) => {
    if (idx === currentSlideIndex) {
      slide.classList.add("active");
    } else {
      slide.classList.remove("active");
    }
  });

  // Cycle slides faster for a more continuous login background
  slideshowInterval = setInterval(() => {
    slides[currentSlideIndex].classList.remove("active");
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    slides[currentSlideIndex].classList.add("active");
  }, 3000);
}

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }
}

// Check auth state on launch
function checkAuth() {
  const isLoggedIn = sessionStorage.getItem("lms_logged_in") === "true";
  if (isLoggedIn) {
    showDashboard();
  } else {
    showLogin();
  }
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
  
  // Render and update
  updateStats();
  renderAll();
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
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  // Simple authentication logic
  if (username === "admin" && password === "admin123") {
    loginError.classList.add("hidden");
    sessionStorage.setItem("lms_logged_in", "true");
    usernameInput.value = "";
    passwordInput.value = "";
    showDashboard();
  } else {
    loginError.textContent = "Invalid username or password. Use admin/admin123.";
    loginError.classList.remove("hidden");
    usernameInput.focus();
  }
});

// Logout execution
logoutBtn.addEventListener("click", () => {
  sessionStorage.removeItem("lms_logged_in");
  showLogin();
});


// ================= 2. PAGE NAVIGATION =================

navLinks.forEach(link => {
  link.addEventListener("click", (e) => {
    const target = link.getAttribute("data-target");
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
  document.getElementById("section-issued").classList.add("hidden");

  // Show active section
  document.getElementById(`section-${targetSection}`).classList.remove("hidden");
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

  statTotalBooks.textContent = total;
  statIssuedBooks.textContent = issued;
  statAvailableBooks.textContent = available;
}

// Global render trigger
function renderAll() {
  if (currentSection === "dashboard") {
    renderDashboardTable();
  } else if (currentSection === "books") {
    renderBooksTable();
  } else if (currentSection === "issued") {
    renderIssuedTable();
  }
}


// ================= 4. DASHBOARD VIEW CONTROLLER =================

function renderDashboardTable() {
  const books = store.getBooks();
  const searchVal = dashboardSearch.value.trim().toLowerCase();

  // Filter books matching search
  const filtered = books.filter(book => {
    return book.title.toLowerCase().includes(searchVal) ||
           book.author.toLowerCase().includes(searchVal) ||
           book.id.toLowerCase().includes(searchVal) ||
           book.category.toLowerCase().includes(searchVal);
  });

  dashboardRecentTbody.innerHTML = "";

  if (filtered.length === 0) {
    dashboardRecentTbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
          <p>No books match your search criteria</p>
        </td>
      </tr>
    `;
    return;
  }

  // Render books
  filtered.forEach(book => {
    const row = document.createElement("tr");
    
    const badgeClass = book.status === "Available" ? "badge-available" : "badge-issued";
    
    row.innerHTML = `
      <td><strong>${escapeHTML(book.id)}</strong></td>
      <td>${escapeHTML(book.title)}</td>
      <td>${escapeHTML(book.author)}</td>
      <td>${escapeHTML(book.category)}</td>
      <td><span class="badge ${badgeClass}">${book.status}</span></td>
    `;
    dashboardRecentTbody.appendChild(row);
  });
}

dashboardSearch.addEventListener("input", renderDashboardTable);


// ================= 5. BOOKS CRUD & DIRECT VIEW =================

function getBookCover(book) {
  if (book.coverUrl && book.coverUrl.trim() !== "") {
    return book.coverUrl;
  }
  switch (book.category) {
    case "Fiction":
      return "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400";
    case "Science":
      return "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400";
    case "History":
      return "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=400";
    case "Technology":
      return "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400";
    case "Biography":
      return "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=400";
    default:
      return "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&q=80&w=400";
  }
}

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
    const badgeClass = book.status === "Available" ? "badge-available" : "badge-issued";
    const coverUrl = getBookCover(book);
    
    const actionButton = book.status === "Available" 
      ? `<button class="btn btn-secondary btn-sm" onclick="openIssueModal('${escapeHTML(book.id)}')">Issue</button>` 
      : `<span class="text-muted" style="font-size:0.8rem; font-weight:600; padding:0 0.5rem;">Issued</span>`;

    card.innerHTML = `
      <div class="book-cover-wrapper">
        <img class="book-cover" src="${escapeHTML(coverUrl)}" alt="${escapeHTML(book.title)} Cover">
        <span class="badge ${badgeClass}">${book.status}</span>
      </div>
      <div class="book-details">
        <span class="book-category">${escapeHTML(book.category)}</span>
        <h3 class="book-title">${escapeHTML(book.title)}</h3>
        <p class="book-author">by ${escapeHTML(book.author)}</p>
        <span class="book-id">${escapeHTML(book.id)}</span>
      </div>
      <div class="book-actions">
        ${actionButton}
        <button class="btn btn-secondary btn-sm" onclick="openEditBookModal('${escapeHTML(book.id)}')">
          Edit
        </button>
        <button class="btn btn-danger btn-sm" onclick="deleteBook('${escapeHTML(book.id)}')">
          Delete
        </button>
      </div>
    `;
    booksGrid.appendChild(card);
  });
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
window.deleteBook = function(bookId) {
  const books = store.getBooks();
  const bookIndex = books.findIndex(b => b.id === bookId);
  
  if (bookIndex === -1) return;
  
  const book = books[bookIndex];
  
  // Guard check: cannot delete an issued book
  if (book.status === "Issued") {
    alert(`Cannot delete "${book.title}" because it is currently issued to a student. Return the book first.`);
    return;
  }
  
  if (confirm(`Are you sure you want to delete "${book.title}" (ID: ${book.id})?`)) {
    books.splice(bookIndex, 1);
    store.saveBooks(books);
    updateStats();
    renderAll();
  }
};

// Hook window-level triggers for HTML buttons
quickAddBtn.addEventListener("click", openAddBookModal);
addBookBtn.addEventListener("click", openAddBookModal);
window.openEditBookModal = openEditBookModal;

// Save Book Form Submit handler
bookForm.addEventListener("submit", (e) => {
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
  
  store.saveBooks(books);
  bookDialog.close();
  
  updateStats();
  renderAll();
});


// ================= 6. BOOK ISSUING ENGINE =================

function openIssueModal(preselectedBookId = "") {
  const books = store.getBooks();
  const availableBooks = books.filter(b => b.status === "Available");
  
  issueBookSelect.innerHTML = "";
  issueDialogError.classList.add("hidden");
  issueForm.reset();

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
if (quickIssueBtn) {
  quickIssueBtn.addEventListener("click", () => openIssueModal());
}
if (issueBookBtn) {
  issueBookBtn.addEventListener("click", () => openIssueModal());
}

// Submit Issue Form logic
if (issueForm) {
  issueForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const bookId = issueBookSelect ? issueBookSelect.value : "";
    const studentName = document.getElementById("issue-student-name").value.trim();
    const issueDate = document.getElementById("issue-date").value;
    const returnDate = document.getElementById("issue-return-date").value;
    
    if (!bookId) {
      issueDialogError.textContent = "Please select a valid book to issue.";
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
    const targetBook = books.find(b => b.id === bookId);
    
    if (!targetBook || targetBook.status !== "Available") {
      issueDialogError.textContent = "Selected book is no longer available.";
      issueDialogError.classList.remove("hidden");
      return;
    }
    
    // Update Book status
    targetBook.status = "Issued";
    
    // Add Transaction
    const transactions = store.getTransactions();
    const newTx = {
      transactionId: "TX-" + Date.now(),
      bookId: targetBook.id,
      bookTitle: targetBook.title,
      studentName: studentName,
      issueDate: issueDate,
      returnDate: returnDate,
      status: "Issued"
    };
    transactions.unshift(newTx); // Add to the top of list
    
    // Save both
    store.saveBooks(books);
    store.saveTransactions(transactions);
    
    issueDialog.close();
    
    // Notify and update
    updateStats();
    renderAll();
    
    // Redirect to Issued section to show results
    switchSection("issued");
  });
}


// ================= 7. ISSUED BOOKS / TRANSACTION VIEW =================

function renderIssuedTable() {
  const transactions = store.getTransactions();
  const searchVal = issuedSearch.value.trim().toLowerCase();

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

// Return book action execution
window.returnBook = function(txId) {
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
    
    store.saveBooks(books);
    store.saveTransactions(transactions);
    
    updateStats();
    renderAll();
  }
};

// ================= E-BOOK PORTAL FUNCTIONS =================

let currentEbookPage = 15;
let ebookBookmarks = [5, 12, 15];

function toggleEbookPortal() {
  const portal = document.getElementById("ebook-portal");
  if (portal) {
    const isHidden = portal.classList.toggle("hidden");
    document.body.classList.toggle("no-scroll", !isHidden);
  }
}

function openEbookViewer(bookId) {
  const viewer = document.getElementById("ebook-viewer");
  const titleMap = {
    "gatsby": "The Great Gatsby",
    "pride": "Pride and Prejudice",
    "1984": "1984"
  };
  
  document.getElementById("ebook-title").textContent = titleMap[bookId] || "E-Book";
  currentEbookPage = 15;
  
  if (viewer) {
    viewer.classList.remove("hidden");
    // Trigger animations
    const bookOnTable = document.getElementById("book-on-table");
    const pages = document.querySelectorAll(".ebook-page");
    
    if (bookOnTable) {
      bookOnTable.style.animation = "none";
      setTimeout(() => {
        bookOnTable.style.animation = "bookLift 0.8s ease-out forwards";
      }, 10);
    }
    
    pages.forEach(page => {
      page.style.animation = "none";
    });
    
    setTimeout(() => {
      updatePageDisplay();
      pages.forEach((page, index) => {
        page.style.animation = index === 0 ? "pageFlip 0.6s ease-out forwards" : "pageFlip 0.6s ease-out 0.2s forwards";
      });
    }, 10);
  }
}

function closeEbookViewer() {
  const viewer = document.getElementById("ebook-viewer");
  if (viewer) {
    viewer.classList.add("hidden");
  }
}

function nextPage() {
  currentEbookPage += 2;
  if (currentEbookPage > 180) currentEbookPage = 180;
  
  // Trigger page flip animation
  const pages = document.querySelectorAll(".ebook-page");
  pages.forEach(page => page.style.animation = "none");
  
  setTimeout(() => {
    updatePageDisplay();
    pages.forEach((page, index) => {
      page.style.animation = index === 0 ? "pageFlip 0.6s ease-out forwards" : "pageFlip 0.6s ease-out 0.2s forwards";
    });
  }, 10);
}

function previousPage() {
  currentEbookPage -= 2;
  if (currentEbookPage < 1) currentEbookPage = 1;
  
  // Trigger page flip animation
  const pages = document.querySelectorAll(".ebook-page");
  pages.forEach(page => page.style.animation = "none");
  
  setTimeout(() => {
    updatePageDisplay();
    pages.forEach((page, index) => {
      page.style.animation = index === 0 ? "pageFlip 0.6s ease-out forwards" : "pageFlip 0.6s ease-out 0.2s forwards";
    });
  }, 10);
}

function updatePageDisplay() {
  const counter = document.getElementById("page-counter");
  const leftPage = document.querySelector(".ebook-page-left .page-number");
  const rightPage = document.querySelector(".ebook-page-right .page-number");
  
  if (counter) counter.textContent = `Page ${currentEbookPage}-${currentEbookPage + 1} of 180`;
  if (leftPage) leftPage.textContent = `Page ${currentEbookPage}`;
  if (rightPage) rightPage.textContent = `Page ${currentEbookPage + 1}`;
}

function toggleBookmark(pageNum) {
  const index = ebookBookmarks.indexOf(pageNum);
  if (index > -1) {
    ebookBookmarks.splice(index, 1);
  } else {
    ebookBookmarks.push(pageNum);
    ebookBookmarks.sort((a, b) => a - b);
  }
  updateBookmarksList();
}

function goToPage(pageNum) {
  currentEbookPage = pageNum;
  updatePageDisplay();
}

function updateBookmarksList() {
  const bookmarksList = document.querySelector(".bookmarks-list");
  if (bookmarksList) {
    bookmarksList.innerHTML = ebookBookmarks.map(page => 
      `<div class="bookmark-item" onclick="goToPage(${page})">📍 Page ${page}</div>`
    ).join("");
  }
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


// Initialize Application
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkAuth);
} else {
  checkAuth();
}
