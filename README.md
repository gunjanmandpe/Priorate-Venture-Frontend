# ⚡ Priorate Flow — Minimal ClickUp-Like Task Management Workspace

Priorate Flow is a lightweight, high-performance, real-time task tracking board built to simulate the real-world engineering team lifecycle: a manager creates a development task, sets a deadline, assigns it to a simulated client-side background worker, and watches it transition from **Open** ➔ **In Progress** ➔ **Done** (or automatically flag as **Overdue** if the deadline expires).

This project showcases clean architectural separation, full asynchronous task tracking, in-browser worker simulation, local storage persistence, responsive glassmorphic design, and instant state synchronization.

---

## 🚀 Key Features

- **🔄 Asynchronous Task Simulation**: Assign tasks to the `Backend` worker, triggering a 12-second background computation that transitions status to `Done` entirely within the browser!
- **💾 Local Storage Persistence**: All tasks, priorities, status states, and custom times are automatically saved to the browser's `localStorage` so your dashboard state persists between page reloads.
- **⏰ Active Overdue Sweeper**: A periodic background daemon monitors task deadlines every 2 seconds. If a task passes its `dueAt` timestamp, it is instantly flagged as `Overdue` and active processing threads are aborted.
- **✨ Live Real-Time Ticking Tickers**: Frontend displays a ticking countdown down to the exact second for each active task. Overdue items display exactly how long they are overdue.
- **🌓 Adaptive Theme Engine**: Instantly toggle between a premium Light Mode and an elegant Dark Mode with glassmorphic cards.
- **⚡ Advanced Sorting, Searching & Priority Filtering**: Instantly search titles and descriptions, filter by status, priority levels (High, Medium, Low), and sort by "Newest First" or "Due Soonest First".
- **🔔 Live Toast Notification Center**: Displays elegant toast popups when tasks are created, assigned, completed, or go overdue.
- **💚 Worker Health Monitor**: Visually tracks system boot status and displays active connection diagnostics of the local in-browser engine.

---

## 🛠️ Tech Stack

- **Framework**: React 19 (via Vite)
- **Icons**: Lucide React
- **Styling**: Premium Vanilla CSS Design System with light/dark theme variables, CSS transitions, and glassmorphic card layers.
- **Engine**: In-Browser Concurrency Queue and Timer Sweeps powered by React hooks (`useState`, `useEffect`, `useRef`).

---

## 📂 Project Structure

```
priorate-task-manager/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.css             # Glassmorphic dashboard styles
│   │   ├── App.jsx             # Main React entry with local simulation engine & timer hooks
│   │   ├── index.css           # Global premium styling design system
│   │   └── main.jsx            # React root DOM rendering script
│   ├── .env                    # Local client configurations
│   ├── index.html              # Main HTML skeleton with SEO optimization
│   ├── package.json            # Vite configuration & dependencies
│   └── vite.config.js          # Vite build config
└── README.md                   # Project documentation
```

---

## 💻 Local Setup Instructions

Follow these quick commands to spin up the local environment in less than a minute.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v16.0.0 or higher recommended).

### Setup and Start the Application
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the Vite dev server:
   ```bash
   npm run dev
   ```
   *The client will boot instantly and serve at **`http://localhost:5173`**.*

---

## ☁️ Deployment Instructions

Since this project has been fully migrated into a zero-latency serverless application, it can be deployed for **free** on **Vercel**, **Netlify**, or **GitHub Pages** within seconds!

### Vercel / Netlify Deployment
1. Connect your Git repository to Vercel/Netlify.
2. Select the **`frontend`** directory as the root folder.
3. Configure the following build options:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Access your live dashboard instantly!

---

## 🧠 Architectural & Implementation Notes

### 1. In-Browser Data Store & Persistence
- The system manages task records inside client-side React state, coupled with a secondary synchronization effect that serializes task arrays into the browser's `localStorage` namespace on every change. 
- High-quality mock tasks are automatically initialized when visiting the app for the first time, ensuring an instantly engaging experience.

### 2. Client-Side Background Worker Simulation
- When a task is assigned, its status transitions to `in progress` and a client-side timer is created inside `activeWorkersRef` using `setTimeout`. 
- After 12 seconds, the worker automatically transitions the task status to `done` and pops a success toast notification.
- Resilient recovery: If you refresh the page during a simulation, the mounting effect detects any task saved as `in progress` and automatically resumes its simulated computation smoothly!

### 3. Active Overdue Prevention Sweeper
- An active client-side thread runs a periodic `setInterval` check every 2 seconds.
- It sweeps through the state to verify if any non-completed task has crossed its deadline. If expired, it triggers an `overdue` transition, aborts the worker processing timer, and notifies the user immediately.
