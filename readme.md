# 🏢 Full Stack Employee Leave Management System

A full-stack Employee Leave Management System built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

This application allows employees to apply for leave and managers/admins to approve or reject leave requests.

---

## 🚀 Features

### 👨‍💼 Employee

- Login authentication
- Apply for leave
- View personal leave requests
- See approval/rejection status
- Logout functionality

### 👨‍💻 Admin / Manager

- Login authentication
- View all leave requests
- Approve leave
- Reject leave

---

## 🛠 Tech Stack

### Frontend

- HTML
- CSS
- JavaScript (Vanilla JS)

### Backend

- Node.js
- Express.js

### Database

- MySQL

---

## 📁 Project Structure

The project follows this structure:

- package.json
- readme.md
- app-screenshots/
  - apply-leave.png
  - employee-dashboard.png
  - employee-login.png
  - manager-dashboard.png
  - manager-login.png
  - pending-state.png
  - rejected-status.png
  - update-status.png
- backend/
  - db.js
  - server.js
- frontend/
  - admin.html
  - employee.html
  - index.html
  - script.js
  - style.css

---

## 🔐 Environment Variables

Create a `.env` file inside the backend folder:

DB_HOST=localhost
DB_USER=your_username
DB_PASSWORD=your_password
DB_NAME=your_database_name
PORT=3000

Make sure `.env` is added in `.gitignore`.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

git clone https://github.com/bingecoder89/full-stack-employee-leave-system.git

### 2️⃣ Install dependencies

npm install

### 3️⃣ Setup MySQL Database

- Create database
- Create required tables (users, leave_requests)

### 4️⃣ Run the server

Server will start at: http://localhost:3000

---

## 📌 API Endpoints

### Authentication

- `POST /login`

### Employee

- `POST /apply-leave`
- `GET /get-leaves/:userId`

### Admin

- `GET /get-all-leave-requests`
- `POST /update-leave-status`

---

🗄️ Database Structure

Database Name: leave_management

---

👤 Users Table

Table Name: users

| Column   | Type     | Description                    |
| -------- | -------- | ------------------------------ |
| id       | INT (PK) | Unique user ID                 |
| name     | VARCHAR  | Name of the user               |
| email    | VARCHAR  | User email (used for login)    |
| password | VARCHAR  | User password                  |
| role     | VARCHAR  | Role (`employee` or `manager`) |

Sample Data

| id  | name     | email                                         | password | role     |
| --- | -------- | --------------------------------------------- | -------- | -------- |
| 3   | employee | [employee@test.com](mailto:employee@test.com) | 1234     | employee |
| 4   | manager  | [manager@test.com](mailto:manager@test.com)   | 1234     | manager  |

---

📅 Leave Requests Table

Table Name: leave_requests

| Column     | Type     | Description                         |
| ---------- | -------- | ----------------------------------- |
| id         | INT (PK) | Unique leave request ID             |
| user_id    | INT (FK) | References `users.id`               |
| leave_type | VARCHAR  | Type of leave (sick-leave/vacation) |
| start_date | DATE     | Leave start date                    |
| end_date   | DATE     | Leave end date                      |
| reason     | TEXT     | Reason for leave                    |
| status     | VARCHAR  | `pending`, `approved`, `rejected`   |

Sample Data

| id  | user_id | leave_type | start_date | end_date   | reason          | status   |
| --- | ------- | ---------- | ---------- | ---------- | --------------- | -------- |
| 42  | 3       | sick-leave | 2026-02-14 | 2026-02-15 | High fever      | approved |
| 43  | 3       | vacation   | 2026-02-18 | 2026-02-26 | Family Function | pending  |

---

## 🧠 Learning Outcomes

- Authentication handling using localStorage
- REST API integration using Fetch API
- Role-based routing (Employee/Admin)
- CRUD operations with MySQL
- Environment variable security using dotenv
- Basic full-stack architecture understanding

---

## 📷 Screenshots

- Employee Login

  ![Employee Login](app-screenshots/employee-login.png)

- Employee Dashboard

  ![Employee Dashboard](app-screenshots/employee-dashboard.png)

- Employee Applied For Leave

  ![Apply Leave](app-screenshots/apply-leave.png)

- Manager Login

  ![Manager Login](app-screenshots/manager-login.png)

- Manager Dashboard

  ![Manager Dashboard](app-screenshots/manager-dashboard.png)

- Employee Applied For Leave (Leave Status: Pending)

  ![Pending State](app-screenshots/pending-state.png)

- Manager Rejected Leave in Manager Dashboard

  ![Rejected Status](app-screenshots/rejected-status.png)

- Leave Status Updated in Employee dashboard

  ![Update Status](app-screenshots/update-status.png)

---

## 📌 Future Improvements

- JWT authentication
- Password hashing (bcrypt)
- Role-based route protection middleware
- Pagination for leave requests
- Deployment (Render / Railway / Vercel)

---

## 👤 Author

**Ankit Bal**

Full Stack Employee Leave Management System: [https://github.com/bingecoder89/full-stack-employee-leave-system.git](https://github.com/bingecoder89/full-stack-employee-leave-system.git)
