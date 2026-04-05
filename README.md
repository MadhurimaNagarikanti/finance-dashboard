#  Finance Dashboard

A modern and responsive **Finance Dashboard UI** built using React.
This application helps users track their financial activity, visualize spending patterns, and manage transactions efficiently.

---

##  Features

###  Dashboard Overview

* Total Balance, Income, and Expenses cards
* Visual insights using charts
* Clean and centered UI design

###  Data Visualization

* Line chart for spending trends
* Pie chart for category-wise expenses

###  Transactions Management

* View all transactions in a structured table
* Search transactions by category
* Filter by Income / Expense
* Proper table alignment with borders

###  Role-Based UI

* Viewer → Can only view data
* Admin → Can manage transactions (UI simulation)

###  Insights Section

* Highest spending category
* Total expenses and transaction count

---

## 🛠️ Tech Stack

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 📊 Recharts
* 🧠 JavaScript (ES6)

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Layout.jsx
│   ├── SummaryCard.jsx
│   ├── Charts.jsx
│   ├── TransactionTable.jsx
│   └── Insights.jsx
│
├── data/
│   └── mockData.js
│
├── pages/
│   └── Dashboard.jsx
│
├── App.jsx
└── main.jsx
```

---

##  Installation & Setup

1. Clone the repository:

```
git clone https://github.com/YOUR_USERNAME/finance-dashboard.git
```

2. Navigate to the project folder:

```
cd finance-dashboard
```

3. Install dependencies:

```
npm install
```

4. Run the development server:

```
npm run dev
```

---

##  Usage

* Open `http://localhost:5173`
* View dashboard summary
* Explore charts and insights
* Use search and filters in transactions
* Switch roles using dropdown

---

##  Future Enhancements

* Dark mode 
* Add/Edit transactions
* Local storage persistence
* Export data (CSV/JSON)
* Authentication system

---

## 👤 Author

**Madhurima Nagarikanti**

---

##  Acknowledgements

This project was built as part of a frontend development assignment to demonstrate UI design, state management, and component structuring skills.

---
