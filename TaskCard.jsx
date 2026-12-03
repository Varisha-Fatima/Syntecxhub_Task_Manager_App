
import { useState } from "react";

function TaskCard({ task, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description || "",
    dueDate: task.dueDate
      ? new Date(task.dueDate).toISOString().split("T")[0]
      : "",
    status: task.status
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert("Task title is required");
      return;
    }

    await onEdit(task._id, {
      ...formData,
      dueDate: formData.dueDate || null
    });

    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="task-card edit-task-card">
        <h3>Edit Task</h3>

        <form onSubmit={handleSubmit}>
          <label>Task Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <label>Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
          />

          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <div className="task-actions">
            <button type="submit">Save Changes</button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h3>{task.title}</h3>

        <span
          className={`status ${task.status
            ?.toLowerCase()
            .replace(" ", "-")}`}
        >
          {task.status}
        </span>
      </div>

      <p>
        {task.description || "No description provided."}
      </p>

      {task.dueDate && (
        <p className="due-date">
          Due Date:{" "}
          {new Date(task.dueDate).toLocaleDateString()}
        </p>
      )}

      <div className="task-actions">
        <button onClick={() => setIsEditing(true)}>
          Edit
        </button>

        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
