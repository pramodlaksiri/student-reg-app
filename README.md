# SRR - Student Registration System

A lightweight, modern, and clean **Student Registration System** built with **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)**. No heavy frameworks, React, or Node.js dependencies are required to run this project.

![SRR System Banner](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-emerald?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

---

## 🌟 Key Features

- 🎓 **Student Registration**: Easily register new students with custom or auto-generated Student IDs, course selection, contact info, and status.
- 🔍 **Real-Time Search & Filtering**: Instant live search by name, student ID, or email, with category filters for Course and Enrollment Status.
- 📊 **Interactive Dashboard Metrics**: Live counter stats showing Total Registered Students, Active Students, Total Available Courses, and Latest Registration Date.
- ✏️ **Full CRUD Operations**:
  - **Create**: Add new student profiles.
  - **Read**: View full student cards in an interactive profile popup modal.
  - **Update**: Edit existing student details seamlessly.
  - **Delete**: Remove student records with confirmation alerts.
- 💾 **Data Persistence (`localStorage`)**: Saves all student records directly in the user's browser, so data remains safe even after refreshing.
- 📁 **CSV Data Export**: Export student records directly into an Excel/CSV file with a single click.
- 📱 **Clean Responsive UI**: Designed with clean typography (Inter font), modern emerald color accents, card shadows, and responsive layout for desktop and mobile.

---

## 🚀 How to Run Locally

Since this project uses pure HTML/CSS/JS, **no installation or `npm install` is required**!

### Option 1: Direct File Opening
Simply open the `index.html` file in your favorite web browser (Chrome, Edge, Firefox, Safari):
```bash
double-click index.html
```

### Option 2: Using Python Simple Server
```bash
# In your terminal inside the project directory:
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

---

## 📤 How to Push This Project to Your GitHub Account

Follow these quick steps to push this project to your GitHub profile:

### Step 1: Create a New Repository on GitHub
1. Go to [GitHub.com](https://github.com) and log into your account.
2. Click the **"+"** icon in the top right corner and select **"New repository"**.
3. Name your repository (e.g., `student-registration-system`).
4. Keep it **Public** (or Private), and leave *"Add a README file"* **UNCHECKED** (since we already have one).
5. Click **"Create repository"**.

### Step 2: Push Local Code to GitHub via Terminal
Open your terminal in the project folder and run the following commands (replace `YOUR_USERNAME` with your GitHub username):

```bash
# 1. Initialize Git repository
git init

# 2. Add all files
git add .

# 3. Commit changes
git commit -m "Initial commit: SRR Student Registration System"

# 4. Set main branch
git branch -M main

# 5. Connect to your GitHub repository
git remote add origin https://github.com/YOUR_USERNAME/student-registration-system.git

# 6. Push to GitHub
git push -u origin main
```

---

## 📂 Project Structure

```
student-registration-system/
├── index.html       # Single-page app structure, forms, tables & modals
├── style.css        # Clean CSS design system & responsive styling
├── app.js           # Pure JavaScript logic, state & localStorage engine
└── README.md        # Documentation and GitHub push guide
```

---

## 📜 License
This project is open-source under the [MIT License](LICENSE).
