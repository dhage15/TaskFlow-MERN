
import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatCard from "./components/StatCard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./services/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [success, setSuccess] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const fetchTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load tasks. Please check the backend server."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadTasks = async () => {
      await fetchTasks();
    };

    loadTasks();
  }, []);

  const handleSaveTask = async (taskData) => {
    try {
      setError("");
      setSuccess("");

      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setSuccess("Task updated successfully!");
        setEditingTask(null);
      } else {
        await createTask(taskData);
        setSuccess("Task created successfully!");
      }

      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save task. Please try again."
      );
    }
  };

  const handleDeleteTask = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteTask(id);

      setTasks((previousTasks) =>
        previousTasks.filter((task) => task._id !== id)
      );

      if (editingTask?._id === id) {
        setEditingTask(null);
      }

      setSuccess("Task deleted successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete task. Please try again."
      );
    }
  };

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || task.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Topbar />

        <section className="dashboard-content">
          <div className="welcome-section">
            <h2>Welcome to TaskFlow 👋</h2>
            <p>Organize your work and get things done.</p>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Total Tasks"
              count={totalTasks}
              icon="📋"
              color="#e8efff"
            />

            <StatCard
              title="Pending"
              count={pendingTasks}
              icon="⏳"
              color="#fff2d9"
            />

            <StatCard
              title="In Progress"
              count={inProgressTasks}
              icon="⚡"
              color="#e9e3ff"
            />

            <StatCard
              title="Completed"
              count={completedTasks}
              icon="✅"
              color="#dcfce7"
            />
          </div>

          {error && (
            <div className="message error-message">
              {error}
            </div>
          )}

          {success && (
            <div className="message success-message">
              {success}
            </div>
          )}

          <div className="dashboard-grid">
            <section className="form-section">
              <TaskForm
                key={editingTask?._id || "new-task"}
                onAddTask={handleSaveTask}
                editingTask={editingTask}
                onCancel={() => setEditingTask(null)}
              />
            </section>

            <section className="tasks-section" id="tasks">
              <div className="section-heading">
                <h2>My Tasks</h2>
                <span>
                  {filteredTasks.length} of {totalTasks} tasks
                </span>
              </div>

              <div className="task-filters">
                <input
                  type="text"
                  placeholder="Search tasks by title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              {loading ? (
                <p>Loading tasks...</p>
              ) : (
                <TaskList
                  tasks={filteredTasks}
                  onEdit={setEditingTask}
                  onDelete={handleDeleteTask}
                />
              )}
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
