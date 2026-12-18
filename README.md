# Fay Dashboard — Book Management Admin Panel

A comprehensive, responsive admin dashboard designed to manage an online bookstore or digital library. It provides full CRUD operations for books, category organization, comment moderation, and visual analytics.


## ✨ Key Features
* **Full Books CRUD:** Create, read, update, and delete book entries with rich-text descriptions powered by **CKEditor 5**.
* **Categories Management:** Organize, add, edit, and filter books across structured categories.
* **Comments Moderation:** Review, approve, or delete user reviews and comments on books.
* **Interactive Data Tables & Charts:** Sortable, filterable data grids (**MUI X Data Grid**) and visual analytics (**MUI X Charts**).
* **Multi-Language Support (i18n):** Seamless language switching powered by **i18next**.
* **Form Validation & Alerts:** Robust form handling with **React Hook Form** and instant toast notifications (**React Hot Toast**).

## 🛠️ Tech Stack
* **Framework:** React 18 (Vite 5)
* **UI Libraries:** Material UI (MUI), Joy UI, Headless UI, Tailwind CSS
* **Data Visualization:** MUI X Data Grid, MUI X Charts
* **Forms & Rich Text:** React Hook Form, CKEditor 5
* **Internationalization:** i18next, React-i18next
* **Routing & HTTP:** React Router v6, Axios

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables** *(if applicable)*:
   Create a `.env` file in the root directory and add your API base URL:
   ```env
   VITE_API_URL=your_api_url_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser to view the dashboard.
