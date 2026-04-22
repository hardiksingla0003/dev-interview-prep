# 🎯 Dev Interview Prep Board

A personal interview preparation tracker built with React and Tailwind CSS. Organize questions, track company applications, quiz yourself, and monitor your progress — all in one place.

🔗 **Live Demo**: [dev-interview-prep.vercel.app](https://dev-interview-prep.vercel.app/dashboard)

---

## 📸 Screenshots

### 🏠 Dashboard

![Dashboard](./screenshots/Dashboard.png)

### 📚 Questions

![Questions](./screenshots/Questions.png)

### 🧠 Quiz

![Quiz](./screenshots/Quiz.png)

### 🏬 Companies

![Companies](./screenshots/Companies.png)

### ⚙️ Settings

![Settings](./screenshots/Settings.png)

---

## ✨ Features

- 📚 **Question Bank** — Full CRUD with category, difficulty, status tracking
- 🧠 **Quiz Mode** — Self-quiz with pass/fail tracking and session scores
- 🏢 **Company Tracker** — Track job applications and their status
- 📊 **Dashboard** — Progress overview, streak counter, charts, recent activity
- 📤 **Import / Export** — Share or backup your question bank as JSON
- 🌙 **Dark Mode** — System preference detection + manual toggle
- 🔔 **Toast Notifications** — Feedback on all actions
- 📱 **Responsive Design** — Works on mobile and desktop
- ⚡ **Skeleton Loaders** — Smooth loading states
- 🔥 **Study Streak** — Track consecutive days of studying

---

## 🖥️ Pages

| Page          | Description                                                                                                |
| ------------- | ---------------------------------------------------------------------------------------------------------- |
| **Dashboard** | Stats overview, progress by category, bar chart, recent questions, company applications                    |
| **Questions** | Full CRUD question bank with search, filter by category/difficulty/status, sort, pagination, import/export |
| **Quiz**      | Configure by category/difficulty/count, reveal answers, mark pass/fail, view results and review            |
| **Companies** | Track job applications with status badges, search, filter, full CRUD                                       |
| **Settings**  | Profile name, dark mode toggle, notifications, stats, danger zone                                          |

---

## 🛠️ Tech Stack

| Technology      | Purpose                       |
| --------------- | ----------------------------- |
| React 18        | UI Library                    |
| React Router v6 | Client-side routing           |
| Tailwind CSS    | Styling                       |
| Recharts        | Charts and data visualization |
| Lucide React    | Icons                         |
| React Hot Toast | Toast notifications           |
| localStorage    | Data persistence              |
| Vite            | Build tool                    |

---

## 📁 Project Structure

```
src/
├── api/                  # Data layer (localStorage CRUD)
│   ├── questionsApi.js
│   ├── companiesApi.js
│   └── progressApi.js
├── components/           # Reusable components
│   ├── MainLayout.jsx
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── Modal.jsx
│   ├── Pagination.jsx
│   ├── StatCard.jsx
│   ├── ProgressBar.jsx
│   ├── QuestionCard.jsx
│   ├── QuestionForm.jsx
│   └── CompanyForm.jsx
├── context/              # React Context
│   └── ThemeContext.jsx
├── hooks/                # Custom hooks
│   └── useDebounce.js
├── pages/                # Page components
│   ├── Dashboard.jsx
│   ├── Questions.jsx
│   ├── Quiz.jsx
│   ├── Companies.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
├── routes/               # Routing
│   └── AppRoutes.jsx
└── utils/                # Constants and helpers
    └── constants.js
```

---

## ⚙️ Run Locally

```bash
# Clone the repository
git clone https://github.com/hardiksingla0003/dev-interview-prep.git

# Navigate to project
cd dev-interview-prep

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🧠 Key Implementation Details

- **Custom `useDebounce` hook** — prevents filtering on every keystroke, only fires after 300ms of no input
- **`useMemo` for filtering** — filtered/sorted lists are memoized to avoid recalculation on unrelated re-renders
- **`useCallback` on handlers** — prevents unnecessary re-renders of child components
- **API abstraction layer** — all localStorage operations go through `api/` files, making it easy to swap in a real backend
- **Study streak tracking** — `progressApi.js` compares today's date with `lastStudied` to maintain a consecutive day streak
- **Import/Export** — uses `FileReader` API for import and `Blob + URL.createObjectURL` for export
- **Dark mode** — detects system preference on first visit, persists user choice in localStorage

---

## 📌 Note

This project uses `localStorage` for data persistence as a demo. In production, the `api/` layer would be replaced with real API calls to a backend server. The clean abstraction means only the api files would need to change.
