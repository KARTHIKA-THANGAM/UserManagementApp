# User Management App

A full-stack web application to **view, add, edit, delete, search, sort, filter, and paginate users**.  
Backend is Node.js + Express with a local JSON database. Frontend is React with functional components.

---

## 📂 Project Structure

user-management-app/
│
├── backend/
│ ├── server.js
│ ├── db.json
│ └── package.json
│
└── frontend/
├── package.json
├── public/
│ └── index.html
└── src/
├── index.js
├── App.js
├── api.js
├── App.css
└── components/
├── UserList.js
├── UserForm.js
├── Pagination.js
├── FilterPopup.js
├── SearchBar.js
└── styles/
├── UserList.css
├── UserForm.css
├── Pagination.css
├── FilterPopup.css
└── SearchBar.css

sql
Copy code

---

## ⚡ Features

- **View Users:** Display all users in a table with ID, First Name, Last Name, Email, Department.
- **Add User:** Add a new user to the database.
- **Edit User:** Update existing user details.
- **Delete User:** Remove a user.
- **Search & Filter:** Filter users by name, email, department.
- **Pagination:** Page users with limits 10, 25, 50, 100.
- **Responsive UI:** Works on desktop and mobile.
- **Permanent Storage:** All changes saved in `db.json`.

---

## 🛠️ Backend Setup

1. Navigate to backend folder:
```bash
cd backend
Install dependencies:

bash
Copy code
npm install
Start server:

bash
Copy code
node server.js
Server runs at: http://localhost:5000

🛠️ Frontend Setup
Navigate to frontend folder:

bash
Copy code
cd frontend
Install dependencies:

bash
Copy code
npm install
Start frontend:

bash
Copy code
npm start
Frontend runs at: http://localhost:3000

💾 Notes
Database: Backend uses db.json as storage. Any user added/edited/deleted is permanently saved.

API Endpoints:

GET /users - List users (supports pagination, search, sort)

POST /users - Add new user

PUT /users/:id - Update user

DELETE /users/:id - Delete user

Frontend: Uses React functional components with separate CSS for each component. Axios handles API requests.

✅ Usage
Start backend server (node server.js in backend/).

Start frontend (npm start in frontend/).

Open browser at http://localhost:3000.

Use the interface to add, edit, delete, search, filter, and paginate users.