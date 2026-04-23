# 🍲 Recipe Book App (React + Redux + Vite)

## 📌 Project Overview
The **Recipe Book App** is a web application built using **React (Vite)**, **Redux**, and **JSON Server**. It allows users to **add, view, update, delete, search, sort, and filter recipes** with a simple authentication system.

---

## 🚀 Features

### 🔐 User Authentication
- Simple login using `localStorage`
- Protected routes using `PrivateRoute`
- Only logged-in users can:
  - Add recipes  
  - Edit recipes  
  - Delete recipes  

---

### 📋 Recipe Management (CRUD)
- ➕ Add new recipes  
- 📖 View all recipes  
- ✏️ Edit existing recipes  
- ❌ Delete recipes  

---

### 🔎 Search, Sort & Filter
- 🔍 Search recipes by title  
- 🔄 Sort by:
  - Name  
  - Cooking Time  
- 🎯 Filter by:
  - Veg  
  - Non-Veg  

---

### 🎨 UI & Styling
- Bootstrap-based responsive UI  
- Custom CSS styling  
- Clean card layout  

---

## 🧠 Tech Stack

- **Frontend:** React (Vite)  
- **State Management:** Redux + Redux Thunk  
- **Backend:** JSON Server  
- **Routing:** React Router DOM  
- **Styling:** Bootstrap + Custom CSS  
- **API Calls:** Fetch API  

---

## 📁 Folder Structure
src/<br/>
├── components/<br/>
│ ├── Navbar.jsx<br/>
│ ├── RecipeList.jsx<br/>
│ ├── RecipeForm.jsx<br/>
│ ├── RecipeDetails.jsx<br/>
│ ├── Login.jsx<br/>
│ └── PrivateRoute.jsx<br/>
│<br/>
├── redux/<br/>
│ ├── store.js<br/>
│ ├── reducer.js<br/>
│ └── thunks.js<br/>
│<br/>
├── App.jsx<br/>
├── main.jsx<br/>
└── index.css<br/>


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone <your-repo-link>
cd recipe-book
```
## Install Dependencies
```
npm install
```
## Start React App
```
npm run dev
```
## Start JSON Server
```
json-server --watch db.json --port 3000
```
## 🗄️ Sample db.json
```
{
  "recipes": []
}
```
## 🔄 Application Flow
```
User → Login → Access App
        ↓
Redux Thunk → Fetch API → JSON Server
        ↓
Reducer → Store → UI Update
```

## 🔑 Key Concepts Used

- React Functional Components  
- Hooks (`useState`, `useEffect`)  
- Redux Store & Reducers  
- Redux Thunk (Async operations)  
- Fetch API (CRUD operations)  
- Protected Routes  
- Conditional Rendering  

---

## ⚠️ Important Notes

- JSON Server must run on **port 3000**  
- Login is simulated using `localStorage`  
- Cooking time is stored as a **number** for proper sorting  
- No external authentication library used  

---

## 💯 Conclusion

This project demonstrates a complete **frontend-based full-stack simulation**, covering:

- State management  
- API handling  
- Authentication  
- CRUD operations  
- UI/UX design  

---

## 👨‍💻 Author

**Pruthvi Pardiwala**
