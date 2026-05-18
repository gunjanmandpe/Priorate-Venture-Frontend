import React from 'react';
import { User, Clock, Server, CheckCircle2 } from 'lucide-react';

const TaskCard = ({ task, handleAssignTask, handleCompleteTask, getRemainingTime, formatTime }) => {
  const remaining = getRemainingTime(task);
  const isOverdue = remaining.isOverdue;
  const isDone = remaining.isDone;

  return (
    <div className={`task-card status-${task.status.replace(" ", "-")}`}>
      {/* Title and Badges */}
      <div className="task-card-header">
        <div className="task-title-area">
          <div className="task-title-row">
            <span className="task-title">{task.title}</span>
            
            {/* Priority Badge */}
            <span className={`priority-badge priority-${task.priority || 'medium'}`}>
              {task.priority || 'medium'}
            </span>
          </div>
          
          {/* Status Badges */}
          <div className="task-badges-row" style={{ marginTop: '0.5rem' }}>
            <span className={`status-badge ${task.status}`}>
              <span className="api-health-dot"></span>
              {task.status}
            </span>

            {task.assignee && (
              <span className="assignee-badge">
                <User size={12} />
                Assignee: {task.assignee}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Task Description */}
      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {/* Timeline Counts */}
      <div className="task-metadata">
        <div className="meta-field">
          <span>Created:</span>
          <span className="meta-value">{formatTime(task.createdAt)}</span>
        </div>
        
        <div className="meta-field">
          <span>Deadline:</span>
          <span className="meta-value">{formatTime(task.dueAt)} (Due: {new Date(task.dueAt).toLocaleDateString()})</span>
        </div>
      </div>

      {/* Countdown Progress Ticker */}
      <div className={`countdown-container ${isOverdue ? 'danger' : isDone ? 'safe' : ''}`}>
        <Clock size={14} />
        <span className="countdown-ticker">{remaining.text}</span>
      </div>

      {/* Card Actions */}
      {(task.status === "open" || task.status === "in progress") && (
        <div className="task-actions">
          {task.status === "open" && (
            <button
              onClick={() => handleAssignTask(task.id, task.title)}
              className="btn-action btn-assign"
            >
              <Server size={12} />
              Assign to Backend
            </button>
          )}
          
          {/* Optional Bonus Manual complete trigger */}
          <button
            onClick={() => handleCompleteTask(task.id, task.title)}
            className="btn-action btn-complete"
          >
            <CheckCircle2 size={12} />
            Complete Task
          </button>
        </div>
      )}
    </div>
  );
}; 

export default TaskCard;
