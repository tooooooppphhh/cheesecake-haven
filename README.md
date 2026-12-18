# 🍰 Cheesecake Haven

**Cheesecake Haven** is a web-based cheesecake ordering system that allows customers to browse available cheesecakes, add products to their cart, and place orders. The system integrates a frontend interface, a Node.js API, and a COBOL program to process orders and calculate the total amount.

## 📌 Project Overview

This project demonstrates how different technologies can work together to create a functional online ordering system.

The frontend handles the customer interface, the Node.js backend manages API requests and inventory, and the COBOL program performs the order calculations and processing.

## ✨ Features

- Display available cheesecake products.
- View product prices and available stock.
- Add products to the shopping cart.
- Remove products from the shopping cart.
- Automatically calculate the cart total.
- Place and process customer orders.
- Validate product quantities.
- Prevent orders that exceed available stock.
- Automatically deduct purchased quantities from inventory.
- Save inventory changes using a JSON file.
- Display updated stock after successful orders.

## 🧀 Available Products

| Product | Price |
|---|---:|
| Regular Cheesecake | ₱150.00 |
| Blueberry Cheesecake | ₱180.00 |
| Strawberry Cheesecake | ₱180.00 |
| New York Style Cheesecake | ₱200.00 |

*Prices and inventory can be modified in the backend inventory file.*

## 🛠️ Technologies Used

- **HTML** – Structures the website.
- **CSS** – Handles the website's design and layout.
- **JavaScript** – Provides frontend functionality and API communication.
- **Node.js** – Runs the backend server.
- **Express.js** – Handles API routes and HTTP requests.
- **JSON** – Stores product and inventory information.
- **COBOL** – Processes orders and calculates subtotals and grand totals.
- **GitHub Codespaces** – Development environment and project workspace.

## 📂 Project Structure

```text
cheesecake-haven/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── inventory.json
│
├── cobol/
│   └── order_processor.cob
│
└── README.md
```

## ⚙️ How to Run the Project

### Requirements

- Node.js
- npm
- GnuCOBOL
- GitHub Codespaces or a local development environment

### Step 1: Install Dependencies

Open the terminal inside the backend folder:

```bash
cd backend
npm install
```

### Step 2: Compile the COBOL Program

From the main project folder, run:

```bash
cobc -x -o cobol/order_processor cobol/order_processor.cob
```

### Step 3: Start the Backend Server

Open the backend folder and run:

```bash
cd backend
node server.js
```

The server should display:

```text
Cheesecake Haven API running on port 3000
```

### Step 4: Open the Website

Open the forwarded port 3000 in GitHub Codespaces to access the Cheesecake Haven website.

## 🔄 How the System Works

1. The customer opens the website and views the available cheesecakes.
2. The frontend retrieves product information from the Node.js API.
3. The customer adds products to the shopping cart.
4. The frontend sends the selected quantities to the backend.
5. The backend validates the requested quantities and available stock.
6. The COBOL program processes the order and calculates the total amount.
7. The backend deducts the purchased quantities from the inventory.
8. The updated inventory is saved in `inventory.json`.
9. The website displays the order result and updated stock.

## 📦 Inventory Management

The system uses `backend/inventory.json` to store product information, including product IDs, names, prices, and stock quantities.

Inventory can be manually adjusted by editing the JSON file. Restart the Node.js server after manually changing inventory values so the updated information is loaded.

## 🎯 Project Objectives

- Develop a functional online ordering website.
- Demonstrate frontend and backend integration.
- Implement API communication using Node.js and Express.js.
- Apply COBOL programming in order processing and calculations.
- Implement inventory validation and stock deduction.
- Demonstrate how multiple programming technologies can work together in one application.

## 👨‍💻 Project Information

**Project Name:** Cheesecake Haven  
**Project Type:** Web-Based Online Ordering System  
**Purpose:** Academic / Educational Project

---

*Cheesecake Haven – Making every order a little sweeter! 🍰*
