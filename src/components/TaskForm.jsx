
import { useState } from "react";

function TaskForm({ onAddTask, subjects = [] }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !subject || !date) {
      alert("Please fill in all fields!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      subject: subject,
      date: date,
      completed: false
    };

    onAddTask(newTask);

    setTitle("");
    setSubject("");
    setDate("");
  };

  return (
    <div className="task-form">
      <h2>Add New Study Task</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Task Name</label>
          <input
            type="text"
            placeholder="Enter study task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          >
            <option value="">Select Subject</option>

            {subjects.map((item) => (
              <option key={item.id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Due Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button type="submit" className="add-task-btn">
          + Add Task
        </button>
      </form>
    </div>
  );
}

export default TaskForm;
