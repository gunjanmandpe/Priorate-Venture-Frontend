import React from 'react';
import { Search, SlidersHorizontal, Activity } from 'lucide-react';
import TaskCard from './TaskCard';

const TaskBoard = ({
  searchQuery, setSearchQuery,
  statusFilter, setStatusFilter,
  priorityFilter, setPriorityFilter,
  sortBy, setSortBy,
  stats,
  isLoading,
  filteredTasks,
  handleAssignTask,
  handleCompleteTask,
  getRemainingTime,
  formatTime,
  tasksLength
}) => {
  return (
    <section className="main-panel">
      {/* Board Search & Filtering Actions */}
      <div className="board-header">
        {/* Search */}
        <div className="search-input-wrapper full-width-search">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="form-input"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-dropdowns-row">
          {/* Status Filter */}
          <select
            className="form-select filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">Status: All</option>
            <option value="open">Open</option>
            <option value="in progress">In Progress</option>
            <option value="done">Done</option>
            <option value="overdue">Overdue</option>
          </select>

          {/* Priority Filter */}
          <select
            className="form-select filter-select"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">Priority: All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Sort By */}
          <select
            className="form-select filter-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="due-soon">Due Soon First</option>
          </select>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="board-stats">
        <div className="stat-item">
          <span className="stat-title">Total</span>
          <span className="stat-value">{stats.total}</span>
        </div>
        <div className="stat-item" style={{ borderLeft: '3px solid #3b82f6' }}>
          <span className="stat-title" style={{ color: '#3b82f6' }}>Open</span>
          <span className="stat-value">{stats.open}</span>
        </div>
        <div className="stat-item" style={{ borderLeft: '3px solid #f59e0b' }}>
          <span className="stat-title" style={{ color: '#f59e0b' }}>In Progress</span>
          <span className="stat-value">{stats.progress}</span>
        </div>
        <div className="stat-item" style={{ borderLeft: '3px solid #10b981' }}>
          <span className="stat-title" style={{ color: '#10b981' }}>Done</span>
          <span className="stat-value">{stats.done}</span>
        </div>
        <div className="stat-item" style={{ borderLeft: '3px solid #ef4444' }}>
          <span className="stat-title" style={{ color: '#ef4444' }}>Overdue</span>
          <span className="stat-value">{stats.overdue}</span>
        </div>
      </div>

      {/* Tasks Container */}
      <div className="tasks-container">
        {isLoading ? (
          <div className="no-tasks-state">
            <Activity className="spin" size={32} />
            <p>Loading your space workflow...</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <div className="no-tasks-state">
            <SlidersHorizontal className="no-tasks-icon" size={36} />
            <span className="no-tasks-title">No Tasks Found</span>
            <p style={{ fontSize: '0.85rem' }}>
              {tasksLength === 0 
                ? "Add a task using the creation form to begin the workflow." 
                : "No tasks match your active filters and search queries."}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <TaskCard 
              key={task.id}
              task={task}
              handleAssignTask={handleAssignTask}
              handleCompleteTask={handleCompleteTask}
              getRemainingTime={getRemainingTime}
              formatTime={formatTime}
            />
          ))
        )}
      </div>
    </section>
  );
};

export default TaskBoard;
