
import { useState } from "react";
import "./Subjects.css";

function Subjects({ subjects = [], onAddSubject, onDeleteSubject }) {
  const [subjectName, setSubjectName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subjectName.trim()) {
      alert("Please enter a subject name!");
      return;
    }

    const newSubject = {
      id: Date.now(),
      name: subjectName.trim(),
      description: description.trim()
    };

    onAddSubject(newSubject);

    setSubjectName("");
    setDescription("");
  };

  return (
    <div className="subjects-page">
      <h2>My Subjects 📚</h2>
      <p>Add and manage your study subjects.</p>

      <form className="subject-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter subject name"
          value={subjectName}
          onChange={(e) => setSubjectName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button type="submit">+ Add Subject</button>
      </form>

      <div className="subjects-grid">
        {subjects.length === 0 ? (
          <p>No subjects added yet. Add your first subject!</p>
        ) : (
          subjects.map((subject) => (
            <div className="subject-card" key={subject.id}>
              <h3>📘 {subject.name}</h3>
              <p>{subject.description}</p>

              <button
                type="button"
                onClick={() => onDeleteSubject(subject.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Subjects;
