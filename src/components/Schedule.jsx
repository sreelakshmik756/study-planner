
import { useState } from "react";
import "./Schedule.css";

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function Schedule({ tasks = [] }) {
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  const monday = new Date(today);
  const dayNumber = (today.getDay() + 6) % 7;

  monday.setDate(today.getDate() - dayNumber + weekOffset * 7);
  monday.setHours(0, 0, 0, 0);

  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    return date;
  });

  const firstDate = weekDays[0].toLocaleDateString("en-US", {
    month: "short",
    day: "numeric"
  });

  const lastDate = weekDays[6].toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="schedule-page">
      <h2>Study Schedule 📅</h2>
      <p className="schedule-subtitle">
        See your tasks day by day.
      </p>

      <div className="schedule-navigation">
        <button onClick={() => setWeekOffset(weekOffset - 1)}>
          Previous Week
        </button>

        <button onClick={() => setWeekOffset(0)}>
          Today
        </button>

        <button onClick={() => setWeekOffset(weekOffset + 1)}>
          Next Week
        </button>
      </div>

      <p className="schedule-date-range">
        {firstDate} - {lastDate}
      </p>

      <div className="schedule-grid">
        {weekDays.map((day) => {
          const dateString = formatDate(day);
          const isToday = dateString === formatDate(today);

          const dayTasks = tasks.filter(
            (task) => task.date === dateString
          );

          return (
            <div
              className={`schedule-day ${isToday ? "today" : ""}`}
              key={dateString}
            >
              <div className="schedule-day-header">
                <strong>
                  {day.toLocaleDateString("en-US", {
                    weekday: "long"
                  })}
                </strong>

                <span>
                  {day.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric"
                  })}
                </span>

                {isToday && <small>Today</small>}
              </div>

              <div className="schedule-tasks">
                {dayTasks.length === 0 ? (
                  <p className="no-tasks">No tasks</p>
                ) : (
                  dayTasks.map((task) => (
                    <div
                      className={`schedule-task ${
                        task.completed ? "task-completed" : ""
                      }`}
                      key={task.id}
                    >
                      <strong>{task.title}</strong>
                      <span>{task.subject}</span>

                      <small>
                        {task.completed ? "✓ Completed" : "Upcoming"}
                      </small>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Schedule;
