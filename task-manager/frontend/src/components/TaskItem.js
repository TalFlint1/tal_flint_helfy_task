import React from 'react';
import '../styles/TaskItem.css';

function TaskItem({ task, onUpdate, onDelete, onToggle }) {
  const priorityColor = {
    low: '#e8f7ee',
    medium: '#fff4e6',
    high: '#ce5f5fff'
  };

  return (
    <div className="task-item">
      <div className="task-item-header">
        <strong className="task-item-title">{task.title}</strong>
        <small className="task-item-date">
          {new Date(task.createdAt).toLocaleString()}
        </small>
        <span
          className="task-item-priority"
          style={{ backgroundColor: priorityColor[task.priority] }}
        >
          {task.priority}
        </span>
      </div>

      <p className={`task-item-desc ${task.completed ? 'task-item-completed' : ''}`}>
        {task.description}
      </p>

      <div className="task-item-footer">
        <span className="task-item-status" style={{ color: task.completed ? 'green' : '#c00' }}>
          {task.completed ? 'Completed' : 'Pending'}
        </span>

        <div className="task-item-actions">
          <button
            className="task-item-btn btn-toggle"
            onClick={() => onToggle(task.id)}
            style={{ backgroundColor: task.completed ? '#e8f7ee' : '#ffe9e9' }}
          >
            {task.completed ? 'Mark Incomplete' : 'Mark Complete'}
          </button>
          <button
            className="task-item-btn btn-edit"
            onClick={() => onUpdate(task.id, task)}
            style={{ backgroundColor: '#e6f7ff' }}
          >
            Edit
          </button>
          <button
            className="task-item-btn btn-delete"
            onClick={() => onDelete(task.id)}
            style={{ backgroundColor: '#eee', color: '#000' }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;