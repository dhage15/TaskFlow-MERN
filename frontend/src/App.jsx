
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

  // Fetch all tasks
  const fetchTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load tasks. Please check the backend server."
      );
      return false;
    } finally {
      setLoading(false);
    }
  };

  // Load tasks when component mounts
  useEffect(() => {
    const loadTasks = async () => {
      await fetchTasks();
    };

    loadTasks();
  }, []);

  // Create or update a task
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
      return true;
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save task. Please try again."
      );
      return false;
    }
  };

  // Delete a task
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

  // Dashboard statistics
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

  // Search and filter tasks
  const filteredTasks = tasks.filter((task) => {
    const taskTitle =
      typeof task.title === "string" ? task.title : "";

    const matchesSearch = taskTitle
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

          {/* Dashboard Statistics */}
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

          {/* Success and Error Messages */}
          {error && (
            <div className="message error-message" role="alert">
              {error}
            </div>
          )}

          {success && (
            <div className="message success-message" role="status">
              {success}
            </div>
          )}

          <div className="dashboard-grid">
            {/* Task Form */}
            <section className="form-section">
              <TaskForm
                key={editingTask?._id || "new-task"}
                onAddTask={handleSaveTask}
                editingTask={editingTask}
                onCancel={() => setEditingTask(null)}
              />
            </section>

            {/* Task List */}
            <section className="tasks-section" id="tasks">
              <div className="section-heading">
                <h2>My Tasks</h2>
                <span>
                  {filteredTasks.length} of {totalTasks} tasks
                </span>
              </div>

              {/* Search and Status Filter */}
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

              {/* Loading State */}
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
