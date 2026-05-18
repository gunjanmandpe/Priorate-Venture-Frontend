import React, { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import TaskBoard from "../components/TaskBoard";
import Toast from "../components/Toast";

const Dashboard = () => {
  // Theme Management
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("priorate-theme") || "light";
  });

  // State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("priorate-tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing tasks from localStorage", e);
      }
    }
    
    // Default high-quality mock tasks if localStorage is empty
    const now = new Date();
    return [
      {
        id: "mock-task-1",
        title: "⚡ Polish Priorate Flow Design System",
        description: "Refine glassmorphic styles, dark mode theme variables, and active states for interactive components.",
        assignee: null,
        status: "done",
        priority: "high",
        createdAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        dueAt: new Date(now.getTime() + 22 * 60 * 60 * 1000).toISOString()
      },
      {
        id: "mock-task-2",
        title: "🛡️ Setup Local Engine Services",
        description: "Migrate database structures into client-side localStorage to support complete offline capability.",
        assignee: null,
        status: "open",
        priority: "high",
        createdAt: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
        dueAt: new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString()
      },
      {
        id: "mock-task-3",
        title: "🔄 Stress Test Worker Concurrency",
        description: "Verify that multiple concurrent background worker threads run smoothly within the in-browser simulator.",
        assignee: "Backend",
        status: "in progress",
        priority: "medium",
        createdAt: new Date(now.getTime() - 5 * 60 * 1000).toISOString(),
        dueAt: new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString()
      }
    ];
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [healthStatus, setHealthStatus] = useState("checking");
  const [toasts, setToasts] = useState([]);

  // Form State
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueInHours, setDueInHours] = useState("24");
  const [priority, setPriority] = useState("medium"); // Bonus feature

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Keep a local timer to force-refresh remaining times every 1 second
  const [, setTick] = useState(0);

  // Map to track active simulated workers in the client (stored in useRef)
  const activeWorkersRef = useRef(new Map());

  // Sync theme with HTML attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("priorate-theme", theme);
  }, [theme]);

  // Sync tasks to localStorage
  useEffect(() => {
    localStorage.setItem("priorate-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Toast Notification helper
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => {
      // Prevent duplicate messages
      if (prev.some((t) => t.message === message)) {
        return prev;
      }
      return [...prev, { id, message, type }];
    });
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Simulated background worker thread runner
  const runWorkerSimulation = (taskId, taskTitle) => {
    // Clear existing worker timer if present for the task
    if (activeWorkersRef.current.has(taskId)) {
      clearTimeout(activeWorkersRef.current.get(taskId));
    }

    const processingTimeMs = 12000; // 12-second computation
    const timeoutId = setTimeout(() => {
      setTasks((prevTasks) => {
        return prevTasks.map((task) => {
          if (task.id === taskId) {
            if (task.status === "in progress") {
              const now = new Date();
              const isOverdue = new Date(task.dueAt) < now;
              const nextStatus = isOverdue ? "overdue" : "done";

              if (isOverdue) {
                addToast(`[Worker] Task "${taskTitle}" finished processing but was already OVERDUE.`, "error");
              } else {
                addToast(`[Worker] Task "${taskTitle}" successfully completed.`, "success");
              }

              return { ...task, status: nextStatus };
            }
          }
          return task;
        });
      });
      activeWorkersRef.current.delete(taskId);
    }, processingTimeMs);

    activeWorkersRef.current.set(taskId, timeoutId);
  };

  // Run initial mount systems
  useEffect(() => {
    // 1. Simulate initial local engine check for a premium experience feel
    const healthTimeout = setTimeout(() => {
      setHealthStatus("ok");
      setIsLoading(false);
    }, 800);

    // 2. Resume active simulations for tasks that are loaded in progress
    tasks.forEach((task) => {
      if (task.status === "in progress" && !activeWorkersRef.current.has(task.id)) {
        runWorkerSimulation(task.id, task.title);
      }
    });

    // 3. Local tick interval to refresh countdowns every second
    const tickInterval = setInterval(() => {
      setTick((t) => t + 1);
    }, 1000);

    // 4. Overdue Sweeper daemon - runs every 2 seconds to transition overdue items and shut down active worker processes
    const overdueSweepInterval = setInterval(() => {
      const now = new Date();
      setTasks((prevTasks) => {
        let updatedAny = false;
        const nextTasks = prevTasks.map((task) => {
          // If past deadline, and not yet done/overdue
          if (task.status !== "done" && task.status !== "overdue" && new Date(task.dueAt) < now) {
            updatedAny = true;
            addToast(`[Overdue Monitor] Task "${task.title}" is now OVERDUE.`, "error");

            // Clear any active processing workers for this task
            if (activeWorkersRef.current.has(task.id)) {
              clearTimeout(activeWorkersRef.current.get(task.id));
              activeWorkersRef.current.delete(task.id);
            }

            return { ...task, status: "overdue" };
          }
          return task;
        });
        return updatedAny ? nextTasks : prevTasks;
      });
    }, 2000);

    return () => {
      clearTimeout(healthTimeout);
      clearInterval(tickInterval);
      clearInterval(overdueSweepInterval);
      activeWorkersRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      activeWorkersRef.current.clear();
    };
  }, []);

  // Handle Form Submission (Create Task)
  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      addToast("Please provide a task title.", "error");
      return;
    }

    setIsSubmitting(true);
    // Simulate minor database latency feel (300ms)
    setTimeout(() => {
      const createdAt = new Date();
      const hrs = dueInHours ? parseFloat(dueInHours) : 24;
      const dueAt = new Date(createdAt.getTime() + hrs * 60 * 60 * 1000);

      const newTask = {
        id: `task-${Date.now()}`,
        title: title.trim(),
        description: description.trim(),
        assignee: null,
        status: "open",
        createdAt: createdAt.toISOString(),
        dueAt: dueAt.toISOString(),
        priority: priority
      };

      setTasks((prev) => [newTask, ...prev]);
      addToast(`Task "${title}" created successfully!`, "success");

      setTitle("");
      setDescription("");
      setDueInHours("24");
      setPriority("medium");
      setIsSubmitting(false);
    }, 300);
  };

  // Assign Task to Backend (Triggers simulated worker)
  const handleAssignTask = (taskId, taskTitle) => {
    setTasks((prevTasks) => {
      return prevTasks.map((task) => {
        if (task.id === taskId) {
          if (task.status === "done" || task.status === "overdue") {
            return task;
          }

          addToast(`"${taskTitle}" assigned to In-Browser Worker. Processing started!`, "info");
          runWorkerSimulation(taskId, taskTitle);

          return {
            ...task,
            assignee: "Backend",
            status: "in progress"
          };
        }
        return task;
      });
    });
  };

  // Complete Task Manually
  const handleCompleteTask = (taskId, taskTitle) => {
    setTasks((prevTasks) => {
      return prevTasks.map((task) => {
        if (task.id === taskId) {
          addToast(`"${taskTitle}" marked as completed!`, "success");

          // Clear running worker
          if (activeWorkersRef.current.has(taskId)) {
            clearTimeout(activeWorkersRef.current.get(taskId));
            activeWorkersRef.current.delete(taskId);
          }

          return {
            ...task,
            status: "done"
          };
        }
        return task;
      });
    });
  };

  // Toggle App Theme
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Format Created At Date
  const formatTime = (isoString) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  // Format Remaining Time Countdown
  const getRemainingTime = (task) => {
    if (task.status === "done") {
      return { text: "Completed", isOverdue: false, isDone: true };
    }

    const dueTime = new Date(task.dueAt).getTime();
    const now = new Date().getTime();
    const difference = dueTime - now;

    if (difference <= 0 || task.status === "overdue") {
      const overdueBy = Math.abs(difference);
      const hours = Math.floor(overdueBy / (1000 * 60 * 60));
      const minutes = Math.floor((overdueBy % (1000 * 60 * 60)) / (1000 * 60));
      return { 
        text: `Overdue by ${hours}h ${minutes}m`, 
        isOverdue: true, 
        isDone: false 
      };
    }

    const hours = Math.floor(difference / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { 
      text: `${hours}h ${minutes}m ${seconds}s left`, 
      isOverdue: false, 
      isDone: false 
    };
  };

  // Filter & Sort Logic
  const filteredTasks = tasks
    .filter((task) => {
      // Search Title or Description
      const matchesSearch = 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Status Filter
      const matchesStatus = statusFilter === "all" || task.status === statusFilter;
      
      // Priority Filter (Fallback if undefined on older items)
      const taskPriority = task.priority || "medium";
      const matchesPriority = priorityFilter === "all" || taskPriority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      if (sortBy === "due-soon") {
        return new Date(a.dueAt) - new Date(b.dueAt);
      }
      return 0;
    });

  // Calculate Stat Counts
  const stats = {
    total: tasks.length,
    open: tasks.filter(t => t.status === "open").length,
    progress: tasks.filter(t => t.status === "in progress").length,
    done: tasks.filter(t => t.status === "done").length,
    overdue: tasks.filter(t => t.status === "overdue").length,
  };

  return (
    <div className="app-container">
      <Header 
        healthStatus={healthStatus} 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      <main className="dashboard-grid">
        <Sidebar 
          handleCreateTask={handleCreateTask}
          title={title} setTitle={setTitle}
          description={description} setDescription={setDescription}
          dueInHours={dueInHours} setDueInHours={setDueInHours}
          priority={priority} setPriority={setPriority}
          isSubmitting={isSubmitting}
        />

        <TaskBoard 
          searchQuery={searchQuery} setSearchQuery={setSearchQuery}
          statusFilter={statusFilter} setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter}
          sortBy={sortBy} setSortBy={setSortBy}
          stats={stats}
          isLoading={isLoading}
          filteredTasks={filteredTasks}
          handleAssignTask={handleAssignTask}
          handleCompleteTask={handleCompleteTask}
          getRemainingTime={getRemainingTime}
          formatTime={formatTime}
          tasksLength={tasks.length}
        />
      </main>

      <Toast toasts={toasts} />

      <footer className="app-footer">
        <p>&copy; 2026 Priorate Venture Task Manager. Built with React & In-Browser Simulation Engine.</p>
      </footer>
    </div>
  );
};

export default Dashboard;
