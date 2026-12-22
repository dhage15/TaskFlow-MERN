


function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <h3>No tasks found</h3>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-item" key={task._id}>
          <div className="task-details">
            <h3>{task.title}</h3>
            <p>{task.description || "No description"}</p>

            <div className="task-meta">
              <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                {task.status}
              </span>

              <span className={`priority ${task.priority.toLowerCase()}`}>
                {task.priority} Priority
              </span>

              <span>
                Due:{" "}
                {task.dueDate
                  ? new Date(task.dueDate).toLocaleDateString()
                  : "Not set"}
              </span>
            </div>
          </div>

          <div className="task-actions">
            <button type="button" onClick={() => onEdit(task)}>
              Edit
            </button>

            <button
              type="button"
              onClick={() => onDelete(task._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
