
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Subjects from "./components/Subjects";
import Schedule from "./components/Schedule";
import Progress from "./components/Progress";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  // Dark Mode
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  // Load subjects
  const [subjectList, setSubjectList] = useState(() => {
    const savedSubjects = localStorage.getItem("mySubjects");
    return savedSubjects ? JSON.parse(savedSubjects) : [];
  });

  // Load tasks
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("studyTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Save tasks
  useEffect(() => {
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Save subjects
  useEffect(() => {
    localStorage.setItem("mySubjects", JSON.stringify(subjectList));
  }, [subjectList]);

  const addSubject = (newSubject) => {
    setSubjectList((prev) => [...prev, newSubject]);
  };

  const deleteSubject = (id) => {
    setSubjectList((prev) =>
      prev.filter((subject) => subject.id !== id)
    );
  };

  const addTask = (newTask) => {
    setTasks((prev) => [...prev, newTask]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );
  };

  const editTask = (id, updatedData) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updatedData }
          : task
      )
    );
  };

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  return (
    <div className={`app-container ${darkMode ? "dark-mode" : ""}`}>

      <Sidebar
        activePage={activePage}
        onPageChange={setActivePage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="main-content">

        <div className="theme-button-container">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        <Header />

        {activePage === "My Subjects" ? (
          <div className="dashboard-content">
            <Subjects
              subjects={subjectList}
              onAddSubject={addSubject}
              onDeleteSubject={deleteSubject}
            />
          </div>

        ) : activePage === "Schedule" ? (
          <div className="dashboard-content">
            <Schedule tasks={tasks} />
          </div>

        ) : activePage === "Progress" ? (
          <div className="dashboard-content">
            <Progress tasks={tasks} />
          </div>

        ) : (
          <div className="dashboard-content">

            <h2 className="welcome-title">
              Welcome to Your Study Space! 👋
            </h2>

            <p className="welcome-text">
              Organize your learning and achieve your goals.
            </p>

            <div className="stats-container">

              <StatCard
                title="Total Subjects"
                value={subjectList.length}
                icon="📚"
                color="purple"
              />

              <StatCard
                title="Total Tasks"
                value={tasks.length}
                icon="📝"
                color="blue"
              />

              <StatCard
                title="Completed Tasks"
                value={completedTasks}
                icon="✅"
                color="green"
              />

            </div>

            <div className="content-grid">

              <TaskForm
                onAddTask={addTask}
                subjects={subjectList}
              />

              <div className="progress-card">

                <h2>Study Progress</h2>

                <h3>
                  {tasks.length === 0
                    ? 0
                    : Math.round(
                        (completedTasks / tasks.length) * 100
                      )}%
                </h3>

                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        tasks.length === 0
                          ? 0
                          : (completedTasks / tasks.length) * 100
                      }%`
                    }}
                  ></div>
                </div>

                <p>{completedTasks} completed</p>
                <p>{pendingTasks} pending</p>

              </div>

            </div>

            <TaskList
              tasks={tasks}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onEditTask={editTask}
            />

          </div>
        )}

      </main>
    </div>
  );
}

export default App;
