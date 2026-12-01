
import { useState } from "react";

function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onEditTask
}) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editSubject, setEditSubject] = useState("");
  const [editDate, setEditDate] = useState("");

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditSubject(task.subject);
    setEditDate(task.date);
  };

  const saveEdit = (id) => {
    if (!editTitle.trim() || !editSubject || !editDate) {
      alert("Please fill in all fields!");
      return;
    }

    onEditTask(id, {
      title: editTitle.trim(),
      subject: editSubject,
      date: editDate
    });

    setEditingId(null);
  };

  return (
    <div className="task-list">
      <h2>My Study Tasks</h2>

      {tasks.length === 0 ? (
        <p className="empty-message">
          No tasks yet. Add your first study task!
        </p>
      ) : (
        tasks.map((task) => (
          <div className="task-item" key={task.id}>
            {editingId === task.id ? (
              <div className="edit-form">
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  placeholder="Task name"
                />

                <select
                  value={editSubject}
                  onChange={(e) => setEditSubject(e.target.value)}
                >
                  <option value="">Select Subject</option>
                  <option value="HTML">HTML</option>
                  <option value="CSS">CSS</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="React">React</option>
                  <option value="Java">Java</option>
                  <option value="SQL">SQL</option>
                </select>

                <input
                  type="date"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                />

                <button type="button" onClick={() => saveEdit(task.id)}>
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <div className="task-details">
                  <h3 className={task.completed ? "completed-task" : ""}>
                    {task.title}
                  </h3>
                  <p>📚 {task.subject}</p>
                  <small>📅 Due: {task.date}</small>
                </div>

                <div className="task-actions">
                  <button
                    className="complete-btn"
                    onClick={() => onToggleTask(task.id)}
                  >
                    {task.completed ? "Undo" : "Complete"}
                  </button>

                  <button
                    className="edit-btn"
                    onClick={() => startEditing(task)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDeleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;
