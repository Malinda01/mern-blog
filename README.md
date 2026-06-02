# Zero Post - MERN Stack Blogging Platform

A lightweight, full-stack blogging application built to demonstrate fundamental CRUD operations and component-based architecture using the MERN stack.

## 🚀 Tech Stack

- **Frontend:** React (bootstrapped with Vite), Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Local via Compass), Mongoose
- **Architecture:** MVC (Model-View-Controller) backend, modular component frontend

## ✨ Features

- **Create & Read:** Users can publish new blog posts and view a chronological feed of all posts.
- **RESTful API:** Clean backend endpoints handling data creation and retrieval.
- **Modular UI:** Frontend built with reusable React components for maintainability.
- **Separation of Concerns:** Backend logic separated into configurations, models, controllers, and routes.

## 🛠️ Local Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB Compass](https://www.mongodb.com/products/compass) installed and running locally

### 1. Clone the repository

\`\`\`bash
git clone <your-repo-url>
cd mern-blog
\`\`\`

### 2. Setup the Backend

\`\`\`bash
cd backend
npm install
\`\`\`

- Create a `.env` file in the `backend` directory and add:
  \`\`\`env
  PORT=5000
  MONGO_URI=mongodb://127.0.0.1:27017/mern_blog
  \`\`\`
- Start the server:
  \`\`\`bash
  node server.js
  # Or use nodemon if installed: npm run dev
  \`\`\`

### 3. Setup the Frontend

Open a new terminal window:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

- The React app will run on `http://localhost:5173`
