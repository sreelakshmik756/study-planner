import "./Progress.css";
function Progress({ tasks = [] }) {
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const percentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="progress-page">
      <h2>My Study Progress 📊</h2>
      <p>Track your learning achievements.</p>

      <div className="progress-stats">

        <div className="progress-box">
          <h3>{totalTasks}</h3>
          <p>Total Tasks</p>
        </div>

        <div className="progress-box completed">
          <h3>{completedTasks}</h3>
          <p>Completed Tasks</p>
        </div>

        <div className="progress-box pending">
          <h3>{pendingTasks}</h3>
          <p>Pending Tasks</p>
        </div>

      </div>

      <div className="overall-progress">
        <h3>Overall Completion</h3>

        <h2>{percentage}%</h2>

        <div className="progress-track">
          <div
            className="progress-indicator"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>

        <p>
          You have completed {completedTasks} out of {totalTasks} tasks.
        </p>
      </div>
    </div>
  );
}

export default Progress;
