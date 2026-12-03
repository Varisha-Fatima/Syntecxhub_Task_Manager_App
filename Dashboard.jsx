
import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAddTask = async (taskData) => {
    try {
      await API.post("/tasks", taskData);
      await fetchTasks();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to add task"
      );
    }
  };

  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to delete task"
      );
    }
  };

  const handleEditTask = async (id, updatedData) => {
    try {
      await API.put(`/tasks/${id}`, updatedData);
      await fetchTasks();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to update task"
      );
    }
  };

  const handleStatusChange = async (task, newStatus) => {
    try {
      await API.put(`/tasks/${task._id}`, {
        status: newStatus
      });

      await fetchTasks();
    } catch (err) {
      alert(
        err.response?.data?.message || "Unable to update status"
      );
    }
  };

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="dashboard">
      <Navbar />

      <main className="dashboard-content">
        <h1>My Dashboard</h1>
        <p>Manage your daily tasks in one place.</p>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{totalTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending Tasks</h3>
            <h2>{pendingTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed Tasks</h3>
            <h2>{completedTasks}</h2>
          </div>
        </div>

        <TaskForm onTaskAdded={handleAddTask} />

        <section className="tasks-list">
          <h2>My Tasks ({tasks.length})</h2>

          {loading ? (
            <p>Loading tasks...</p>
          ) : error ? (
            <p className="error-message">{error}</p>
          ) : tasks.length === 0 ? (
            <p>No tasks yet. Add your first task!</p>
          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <div className="task-wrapper" key={task._id}>
                  <TaskCard
                    task={task}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />

                  <div className="status-update">
                    <label>Update Task Status</label>

                    <select
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
