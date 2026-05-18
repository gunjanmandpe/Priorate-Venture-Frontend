import React from 'react';
import { PlusCircle } from 'lucide-react';

const Sidebar = ({ 
  handleCreateTask, 
  title, setTitle, 
  description, setDescription, 
  dueInHours, setDueInHours, 
  priority, setPriority, 
  isSubmitting 
}) => {
  return (
    <section className="sidebar-panel">
      <div className="card">
        <h2 className="card-title">
          <PlusCircle size={18} />
          Create New Task
        </h2>

        <form onSubmit={handleCreateTask}>
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">
              Task Title *
            </label>
            <input
              id="task-title"
              type="text"
              className="form-input"
              placeholder="e.g. Fix login session timeout"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-desc">
              Description
            </label>
            <textarea
              id="task-desc"
              className="form-textarea"
              placeholder="Provide context or expected behavior..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
            />
          </div>

          <div className="form-row-2col">
            <div className="form-group">
              <label className="form-label" htmlFor="task-due">
                Due in (Hours)
              </label>
              <input
                id="task-due"
                type="number"
                min="1"
                max="720"
                className="form-input"
                value={dueInHours}
                onChange={(e) => setDueInHours(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="task-priority">
                Priority
              </label>
              <select
                id="task-priority"
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="high">🔴 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🔵 Low</option>
              </select>
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>Creating Task...</>
            ) : (
              <>
                <PlusCircle size={16} />
                Add Task
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Sidebar;
