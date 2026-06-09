import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api.js";

function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(TaskForm.emptyTask);
  const [editingTask, setEditingTask] = useState(null);
  const [allTasks, setAllTasks] = useState([]);
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [adminLoading, setAdminLoading] = useState(false);

  const isAdmin = user?.role === "admin";

  const loadTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data.tasks);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not load tasks");
    }
  };

  const loadAllTasks = async () => {
    setError("");
    setAdminLoading(true);

    try {
      const { data } = await api.get("/admin/tasks");
      setAllTasks(data.tasks);
      setShowAllTasks(true);
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not load all tasks");
    } finally {
      setAdminLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const resetForm = () => {
    setForm(TaskForm.emptyTask);
    setEditingTask(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, form);
      } else {
        await api.post("/tasks", form);
      }

      resetForm();
      await loadTasks();
      if (showAllTasks) await loadAllTasks();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not save task");
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (task) => {
    setEditingTask(task);
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status
    });
  };

  const deleteTask = async (taskId) => {
    setError("");

    try {
      await api.delete(`/tasks/${taskId}`);
      await loadTasks();
      if (showAllTasks) await loadAllTasks();
      if (editingTask?._id === taskId) resetForm();
    } catch (apiError) {
      setError(apiError.response?.data?.message || "Could not delete task");
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Tasks</h1>
        </div>
        <div className="user-strip">
          <span>{user?.name}</span>
          <span className="role">{user?.role}</span>
          {isAdmin && (
            <button className="secondary" onClick={loadAllTasks} disabled={adminLoading}>
              {adminLoading ? "Loading..." : "View All Tasks"}
            </button>
          )}
          <button className="secondary" onClick={logout}>
            Logout
          </button>
        </div>
      </header>

      <section className="workspace">
        <aside className="task-editor">
          <h2>{editingTask ? "Edit task" : "Create task"}</h2>
          {error && <p className="error">{error}</p>}
          <TaskForm
            form={form}
            setForm={setForm}
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancel={resetForm}
            loading={loading}
          />
        </aside>

        <section className="task-list" aria-label="Task list">
          <div className="list-header">
            <h2>Your tasks</h2>
            <span>{tasks.length} total</span>
          </div>

          {tasks.length === 0 ? (
            <div className="empty-state">No tasks yet.</div>
          ) : (
            tasks.map((task) => (
              <article className="task-row" key={task._id}>
                <div>
                  <div className="task-title-line">
                    <h3>{task.title}</h3>
                    <span className={`status status-${task.status}`}>{task.status}</span>
                  </div>
                  <p>{task.description || "No description"}</p>
                </div>
                <div className="row-actions">
                  <button className="secondary" onClick={() => startEditing(task)}>
                    Edit
                  </button>
                  <button className="danger" onClick={() => deleteTask(task._id)}>
                    Delete
                  </button>
                </div>
              </article>
            ))
          )}
        </section>
      </section>

      {isAdmin && showAllTasks && (
        <section className="admin-task-section" aria-label="All user tasks">
          <div className="list-header">
            <h2>All user tasks</h2>
            <span>{allTasks.length} total</span>
          </div>

          {allTasks.length === 0 ? (
            <div className="empty-state">No tasks found.</div>
          ) : (
            allTasks.map((task) => (
              <article className="task-row" key={task._id}>
                <div>
                  <div className="task-title-line">
                    <h3>{task.title}</h3>
                    <span className={`status status-${task.status}`}>{task.status}</span>
                  </div>
                  <p>{task.description || "No description"}</p>
                  <p className="task-owner">
                    Owner: {task.createdBy?.name || "Unknown user"}
                    {task.createdBy?.email ? ` (${task.createdBy.email})` : ""}
                  </p>
                </div>
              </article>
            ))
          )}
        </section>
      )}
    </main>
  );
}

export default Dashboard;
