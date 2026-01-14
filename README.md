# Motqdmon News Scraper

A full-stack web application that scrapes, stores, and displays aid-related news from **motqdmon.com**, focusing on Gaza updates.  
The project consists of a **Node.js/Express backend** for scraping + API services, and a **Next.js frontend** for a modern, responsive user interface.

---

## 📌 Overview

This application automatically collects the latest aid-related news, saves them into a database, and displays them on a clean and responsive interface. It prevents duplicated news, supports liking articles, and formats dates for a clean UI.

The system is divided into two major layers:

- **Backend** → scraping, data processing, API
- **Frontend** → UI, data display, animations

---

## 🧩 Technology Stack

### 🟦 Backend (Node.js + Express)

The backend handles all scraping, data storage, and API logic.

| Tool / Library | Purpose                                     |
| -------------- | ------------------------------------------- |
| **Node.js**    | Server-side runtime                         |
| **Express.js** | Builds REST API endpoints                   |
| **MongoDB**    | NoSQL database to store news                |
| **Mongoose**   | Schema modeling + data validation           |
| **Cheerio**    | Parses HTML + extracts news                 |
| **Axios**      | Fetches raw HTML pages                      |
| **Cors**       | Allows frontend to communicate with backend |
| **Dotenv**     | Manages environment variables               |

---

### 🟩 Frontend (Next.js + React)

The frontend is the visual layer shown to the user.

| Tool / Library    | Purpose                               |
| ----------------- | ------------------------------------- |
| **Next.js 16**    | Routing + SSR + optimized performance |
| **React**         | Component-based UI                    |
| **Tailwind CSS**  | Fast, responsive styling              |
| **Framer Motion** | Smooth animations & transitions       |
| **Axios**         | Calls backend API                     |
| **Date-fns**      | Formatting and parsing dates          |
| **React Icons**   | Scalable icons used in UI             |

---

## 🔧 Architecture & Workflow

### **1️⃣ Scraping Process**

📍 _backend/services/scraper.js_

Steps performed for each page (1–10):

1. Fetch HTML using **Axios**
2. Parse HTML using **Cheerio**
3. Extract article Title + Date
4. Clean and format extracted text
5. Compare with database to avoid duplicates
6. Save unique articles into MongoDB

---

### **2️⃣ API & Data Management**

📍 _backend/controllers/_  
📍 _backend/routes/_

The backend exposes REST API endpoints such as:

- `GET /api/news` → fetch news with pagination
- `GET /api/news/search` → search keywords
- `POST /api/news/like/:id` → like an article

🔹 The controller handles:

- sorting
- searching
- filtering
- updating like counts
- returning paginated results

---

### **3️⃣ Frontend User Interface**

📍 _frontend/_

The frontend fetches data from the backend and displays it:

- Each news article appears inside a styled card
- Responsive layout using Tailwind CSS
- Date formatted using date-fns
- Like button integrated with backend API
- Smooth animations via Framer Motion

---

## 🎯 Why This Stack?

### ✔ JavaScript Everywhere

Using JS for both frontend + backend simplifies development and allows code reusability.

### ✔ Clean Separation

- Backend handles scraping + storing + updating data
- Frontend handles display and user interaction

### ✔ Lightweight & Efficient Scraper

Cheerio is fast and ideal for static HTML scraping, unlike heavy tools like Puppeteer.

---

## 📂 Project Structure

```bash
/finalProject_motqdmon
│
├── /motqdmon-backend     # Server & API
│   ├── /controllers      # Route logic
│   ├── /routes           # API endpoints
│   ├── /services         # Scraper logic
│   ├── /models           # Database schemas
│   ├── server.js         # Entry point
│   └── .env              # Environment config
│
└── /motqdmon-frontend    # UI & Client
    ├── /components       # React components
    ├── /app              # Next.js pages & layout
    ├── /public           # Static assets
    └── tailwind.config.ts # Styling config
```

---

## 🚀 How to Run the Project

### **Backend Setup**

```bash
cd motqdmon-backend
npm install
npm start
```

### **Frontend Setup**

```bash
cd motqdmon-frontend
npm install
npm run dev
```

---

#### 🛡 Environment Variables

Create a `.env` file in the `motqdmon-backend` folder with:

```env
MONGO_URI=your_mongodb_connection_string
PORT=8000
```
