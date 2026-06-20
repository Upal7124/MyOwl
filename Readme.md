# 🦉 MyOwl – Student Progress Tracker

## Overview

**MyOwl** is a modern student progress tracking platform designed to help learners organize their study materials, monitor their learning journey, and access educational resources from a single dashboard.

The platform allows users to upload syllabus topics, attach PDF study materials, save YouTube learning resources, and quickly search through available content. MyOwl aims to simplify study management while providing an intuitive and responsive user experience.

---

## Features

* 📚 Add and manage study materials
* 📄 Upload PDF notes and resources
* 🎥 Save YouTube lecture links
* 🔍 Search syllabus topics instantly
* 📅 Track recently updated materials
* 💻 Responsive and modern user interface
* ⚡ Fast data retrieval using MySQL and Express APIs
* 🔄 Dynamic content updates without page refresh

---

## Tech Stack

### Frontend

* React.js
* Tailwind CSS
* JavaScript (ES6+)

### Backend

* Node.js
* Express.js
* Multer (File Upload)

### Database

* MySQL

### Other Tools

* Git & GitHub
* VS Code

---

## Folder Structure

```
MyOwl
│
├── client/
│   ├── src/
│   │   ├── Components/
│   │   ├── Pages/
│   │   ├── Assets/
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server/
│   ├── uploads/
│   ├── routes/
│   ├── server.js
│   ├── db.js
│   └── package.json
│
└── README.md
```

---

## Core Functionalities

### Study Material Management

Users can add new study materials by providing:

* Topic Name
* PDF File
* YouTube Learning Link

All uploaded resources are securely stored and displayed dynamically.

### PDF Upload

* Upload PDF study notes
* Files stored on the server
* File path saved in MySQL

### YouTube Resources

Store educational YouTube links for each topic and access them directly from the dashboard.

### Search Functionality

Instantly search syllabus topics using a keyword-based search.

### Dynamic Dashboard

The application updates newly added materials without requiring a page refresh.

---

## Database Schema

| Column   | Type              |
| -------- | ----------------- |
| IDS      | INT (Primary Key) |
| Syllabus | VARCHAR(255)      |
| Pdf      | VARCHAR(255)      |
| Youtube  | VARCHAR(500)      |
| LastRev  | TIMESTAMP         |

---

## Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/MyOwl.git
```

### Navigate into the project

```bash
cd MyOwl
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

---

## Required Packages

### Frontend

```bash
npm install
```

### Backend

```bash
npm install express mysql2 cors multer dotenv
```

or

```bash
npm install
```

if `package.json` already exists.

---

## Running the Project

### Start Backend

```bash
npm start
```

or

```bash
node server.js
```

### Start Frontend

```bash
npm run dev
```

The application will typically be available at:

```
Frontend:
http://localhost:5173

Backend:
http://localhost:5000
```

---

## Future Enhancements

* User Authentication
* Role-based Access Control
* Progress Analytics Dashboard
* Subject-wise Organization
* Assignment Tracker
* Reminder & Notification System
* Cloud File Storage
* Bookmark/Favorite Resources
* Dark/Light Theme Toggle
* Admin Dashboard
* PDF Preview within Application
* Notes & Comments for each Topic

---

## Screenshots

> Add screenshots of:

* Dashboard
* Add Study Material Modal
* Search Functionality
* Material Cards
* Responsive Mobile View

---

## Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

## License

This project is licensed under the MIT License.

---

## Author

**Upal Ghosh**

MCA Student | Full Stack Developer

---

## Acknowledgements

Special thanks to the open-source community and the creators of React, Express.js, Node.js, Tailwind CSS, and MySQL for providing the tools that made this project possible.
