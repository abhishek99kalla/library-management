import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { promises as fs } from "fs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataFolder = path.join(__dirname, "data");
const dbFile = path.join(dataFolder, "db.json");
const PORT = process.env.PORT || 3000;

const initialBooks = [
  { "id": "BK-1001", "title": "To Kill a Mockingbird", "author": "Harper Lee", "category": "Fiction", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1002", "title": "1984", "author": "George Orwell", "category": "Fiction", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1003", "title": "A Brief History of Time", "author": "Stephen Hawking", "category": "Science", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1004", "title": "The Selfish Gene", "author": "Richard Dawkins", "category": "Science", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1005", "title": "Sapiens: A Brief History of Humankind", "author": "Yuval Noah Harari", "category": "History", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1447069387593-a5de0862481e?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1006", "title": "Clean Code", "author": "Robert C. Martin", "category": "Technology", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1007", "title": "Secondary School Mathematics for Class 8", "author": "R.S. Aggarwal", "category": "Technology", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1008", "title": "Tales from Shakespeare", "author": "Charles and Mary Lamb", "category": "Fiction", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1009", "title": "The Art of Computer Programming", "author": "Donald Knuth", "category": "Technology", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1010", "title": "Indian Art and Culture", "author": "Nitin Singhania", "category": "History", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1011", "title": "A Promised Land", "author": "Barack Obama", "category": "Biography", "status": "Available", "coverUrl": "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400" },
  { "id": "BK-1012", "title": "Discrete Mathematics", "author": "Kenneth H. Rosen", "category": "Technology", "status": "Issued", "coverUrl": "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=400" }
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
const defaultBooksList = initialBooks.concat(generatedBooks);

const defaultData = {
  books: defaultBooksList,
  transactions: [
    { "transactionId": "TX-1002", "bookId": "BK-1002", "bookTitle": "1984", "studentName": "Emily Watson", "issueDate": "2026-05-15", "returnDate": "2026-05-29", "status": "Issued" },
    { "transactionId": "TX-1005", "bookId": "BK-1005", "bookTitle": "Sapiens: A Brief History of Humankind", "studentName": "Michael Chang", "issueDate": "2026-05-20", "returnDate": "2026-06-03", "status": "Issued" },
    { "transactionId": "TX-1007", "bookId": "BK-1007", "bookTitle": "Secondary School Mathematics for Class 8", "studentName": "Abhishek Prasad", "issueDate": "2026-05-14", "returnDate": "2026-05-28", "status": "Issued" },
    { "transactionId": "TX-1008", "bookId": "BK-1008", "bookTitle": "Tales from Shakespeare", "studentName": "Abhishek Prasad", "issueDate": "2026-06-02", "returnDate": "2026-06-16", "status": "Issued" },
    { "transactionId": "TX-1010", "bookId": "BK-1010", "bookTitle": "Indian Art and Culture", "studentName": "Nisha Kapoor", "issueDate": "2026-06-05", "returnDate": "2026-06-19", "status": "Issued" },
    { "transactionId": "TX-1012", "bookId": "BK-1012", "bookTitle": "Discrete Mathematics", "studentName": "Priya Sharma", "issueDate": "2026-05-28", "returnDate": "2026-06-11", "status": "Issued" }
  ],
  users: [
    { "id": "LIB-8B-2026", "name": "Abhishek Prasad", "department": "Computer Science", "email": "abhishek.prasad@booknest.com", "status": "Active", "membership": "Student", "borrowedCount": 2, "overdueCount": 1, "borrowedBooks": [ { "title": "Secondary School Mathematics for Class 8", "bookId": "BK-1007", "issueDate": "2026-05-14", "returnBy": "2026-05-28", "status": "Overdue" }, { "title": "Tales from Shakespeare", "bookId": "BK-1008", "issueDate": "2026-06-02", "returnBy": "2026-06-16", "status": "Due Soon" } ] },
    { "id": "LIB-8C-2027", "name": "Nisha Kapoor", "department": "Arts", "email": "nisha.kapoor@booknest.com", "status": "Active", "membership": "Student", "borrowedCount": 1, "overdueCount": 0, "borrowedBooks": [ { "title": "Indian Art and Culture", "bookId": "BK-1010", "issueDate": "2026-06-05", "returnBy": "2026-06-19", "status": "Due Soon" } ] },
    { "id": "LIB-8D-2028", "name": "Rahul Singh", "department": "Physics", "email": "rahul.singh@booknest.com", "status": "Active", "membership": "Student", "borrowedCount": 0, "overdueCount": 0, "borrowedBooks": [] },
    { "id": "LIB-8E-2029", "name": "Priya Sharma", "department": "Mathematics", "email": "priya.sharma@booknest.com", "status": "Active", "membership": "Student", "borrowedCount": 3, "overdueCount": 0, "borrowedBooks": [ { "title": "Discrete Mathematics", "bookId": "BK-1012", "issueDate": "2026-05-28", "returnBy": "2026-06-11", "status": "Due Soon" }, { "title": "Linear Algebra", "bookId": "BK-1014", "issueDate": "2026-05-30", "returnBy": "2026-06-13", "status": "Due Soon" }, { "title": "Probability Theory", "bookId": "BK-1015", "issueDate": "2026-06-01", "returnBy": "2026-06-15", "status": "Due Soon" } ] },
    { "id": "LIB-9B-2039", "name": "Raima Dutta", "department": "Computer Science", "email": "raimadutta@gmail.com", "status": "Active", "membership": "Student", "borrowedCount": 1, "overdueCount": 0, "borrowedBooks": [ { "title": "To Kill a Mockingbird", "bookId": "BK-1020", "issueDate": "2026-06-10", "returnBy": "2026-06-24", "status": "Due Soon" } ] },
    { "id": "LIB-9C-2040", "name": "Iram Jahan", "department": "Computer Science", "email": "iramjahan@gmail.com", "status": "Active", "membership": "Student", "borrowedCount": 1, "overdueCount": 0, "borrowedBooks": [ { "title": "To Kill a Mockingbird", "bookId": "BK-1020", "issueDate": "2026-06-10", "returnBy": "2026-06-24", "status": "Due Soon" } ] },
    { "id": "LIB-9D-2041", "name": "Anwesha Singha", "department": "Computer Science", "email": "anwesha.singha@gmail.com", "status": "Active", "membership": "Student", "borrowedCount": 1, "overdueCount": 0, "borrowedBooks": [ { "title": "To Kill a Mockingbird", "bookId": "BK-1020", "issueDate": "2026-06-10", "returnBy": "2026-06-24", "status": "Due Soon" } ] }
  ]
};

async function ensureDbFile() {
  try {
    await fs.mkdir(dataFolder, { recursive: true });
    await fs.access(dbFile);
  } catch (error) {
    await fs.writeFile(dbFile, JSON.stringify(defaultData, null, 2), "utf-8");
  }
}

async function readDb() {
  const file = await fs.readFile(dbFile, "utf-8");
  return JSON.parse(file);
}

async function writeDb(data) {
  await fs.writeFile(dbFile, JSON.stringify(data, null, 2), "utf-8");
}

function createTransactionId() {
  return `TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function getBorrowStatus(returnDate) {
  const today = new Date();
  const dueDate = new Date(returnDate);
  return dueDate < today ? "Overdue" : "Due Soon";
}

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/login", (req, res) => {
  const { username, password, role } = req.body;
  if (username === "admin" && password === "admin123") {
    return res.json({ success: true, role: role || "student" });
  }
  return res.status(401).json({ success: false, message: "Invalid username or password" });
});

app.get("/api/books", async (req, res) => {
  const db = await readDb();
  res.json(db.books);
});

app.post("/api/books", async (req, res) => {
  const db = await readDb();
  const book = req.body;

  if (!book.id || !book.title || !book.author) {
    return res.status(400).json({ message: "Book id, title, and author are required." });
  }

  const exists = db.books.some(b => b.id === book.id);
  if (exists) {
    return res.status(409).json({ message: "Book with this ID already exists." });
  }

  const newBook = {
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category || "General",
    status: book.status || "Available",
    coverUrl: book.coverUrl || ""
  };

  db.books.push(newBook);
  await writeDb(db);
  res.status(201).json(newBook);
});

app.put("/api/books/:id", async (req, res) => {
  const db = await readDb();
  const bookId = req.params.id;
  const book = db.books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: "Book not found." });
  }

  Object.assign(book, {
    title: req.body.title ?? book.title,
    author: req.body.author ?? book.author,
    category: req.body.category ?? book.category,
    coverUrl: req.body.coverUrl ?? book.coverUrl,
    status: req.body.status ?? book.status
  });

  await writeDb(db);
  res.json(book);
});

app.delete("/api/books/:id", async (req, res) => {
  const db = await readDb();
  const bookId = req.params.id;
  const index = db.books.findIndex(b => b.id === bookId);

  if (index === -1) {
    return res.status(404).json({ message: "Book not found." });
  }

  const book = db.books[index];
  if (book.status === "Issued") {
    return res.status(400).json({ message: "Cannot delete an issued book." });
  }

  db.books.splice(index, 1);
  await writeDb(db);
  res.status(204).send();
});

app.get("/api/transactions", async (req, res) => {
  const db = await readDb();
  res.json(db.transactions);
});

app.post("/api/transactions", async (req, res) => {
  const { bookIds, studentName, issueDate, returnDate } = req.body;

  if (!Array.isArray(bookIds) || bookIds.length === 0) {
    return res.status(400).json({ message: "At least one book ID is required." });
  }

  if (!studentName || !issueDate || !returnDate) {
    return res.status(400).json({ message: "studentName, issueDate and returnDate are required." });
  }

  const db = await readDb();
  const updatedBooks = db.books.map(book => {
    if (bookIds.includes(book.id) && book.status === "Available") {
      return { ...book, status: "Issued" };
    }
    return book;
  });

  const newTransactions = bookIds
    .filter(bookId => {
      const book = db.books.find(b => b.id === bookId);
      return book && book.status === "Available";
    })
    .map((bookId) => {
      const book = db.books.find(b => b.id === bookId);
      return {
        transactionId: createTransactionId(),
        bookId,
        bookTitle: book.title,
        studentName,
        issueDate,
        returnDate,
        status: "Issued"
      };
    });

  if (newTransactions.length === 0) {
    return res.status(400).json({ message: "No available books found to issue." });
  }

  db.books = updatedBooks;
  db.transactions.unshift(...newTransactions);

  const user = db.users.find(u => u.name.toLowerCase() === studentName.toLowerCase());
  if (user) {
    newTransactions.forEach(tx => {
      const borrowedBook = {
        title: tx.bookTitle,
        bookId: tx.bookId,
        issueDate: tx.issueDate,
        returnBy: tx.returnDate,
        status: getBorrowStatus(tx.returnDate)
      };
      user.borrowedBooks.push(borrowedBook);
      user.borrowedCount += 1;
      if (borrowedBook.status === "Overdue") {
        user.overdueCount += 1;
      }
    });
  }

  await writeDb(db);
  res.status(201).json(newTransactions);
});

app.put("/api/transactions/:id/return", async (req, res) => {
  const db = await readDb();
  const txId = req.params.id;
  const tx = db.transactions.find((item) => item.transactionId === txId);

  if (!tx) {
    return res.status(404).json({ message: "Transaction not found." });
  }

  if (tx.status !== "Issued") {
    return res.status(400).json({ message: "Transaction is already returned." });
  }

  tx.status = "Returned";
  const book = db.books.find(b => b.id === tx.bookId);
  if (book) {
    book.status = "Available";
  }

  const user = db.users.find(u => u.name.toLowerCase() === tx.studentName.toLowerCase());
  if (user) {
    const borrowed = user.borrowedBooks.find(item => item.bookId === tx.bookId);
    if (borrowed) {
      borrowed.status = "Returned";
      user.borrowedCount = Math.max(0, user.borrowedCount - 1);
      if (borrowed.status === "Overdue") {
        user.overdueCount = Math.max(0, user.overdueCount - 1);
      }
    }
  }

  await writeDb(db);
  res.json(tx);
});

app.get("/api/users", async (req, res) => {
  const db = await readDb();
  res.json(db.users);
});

app.get("/api/users/:id", async (req, res) => {
  const db = await readDb();
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }
  res.json(user);
});

app.post("/api/sync", async (req, res) => {
  const { books, transactions, users } = req.body;
  const db = await readDb();
  if (books) db.books = books;
  if (transactions) db.transactions = transactions;
  if (users) db.users = users;
  await writeDb(db);
  res.json({ success: true });
});

app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

await ensureDbFile();
app.listen(PORT, () => {
  console.log(`Library backend running at http://localhost:${PORT}`);
});
