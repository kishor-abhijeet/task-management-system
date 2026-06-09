const emptyTask = {
  title: "",
  description: "",
  status: "pending"
};

function TaskForm({ form, setForm, onSubmit, editingTask, onCancel, loading }) {
  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  return (
    <form className="task-form" onSubmit={onSubmit}>
      <div className="form-grid">
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={updateField}
            placeholder="Title of your task"
            required
          />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={updateField}>
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </label>
      </div>
      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={updateField}
          placeholder="Add enough context to pick this up later"
          rows="3"
        />
      </label>
      <div className="actions">
        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : editingTask ? "Update task" : "Create task"}
        </button>
        {editingTask && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

TaskForm.emptyTask = emptyTask;

export default TaskForm;
