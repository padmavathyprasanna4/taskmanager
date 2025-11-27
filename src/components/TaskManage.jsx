// TaskManage.jsx
import React, { useState } from "react";
import "./TaskManage.css";

const TaskManager = () => {
  // Initial tasks
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete homework", completed: false },
    { id: 2, title: "Wash the dishes", completed: false },
    { id: 3, title: "Go for a walk", completed: false },
  ]);

  // Toggle completed task
  const handleCheckbox = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="task-card">
      <h2>Mini Project 2: Task Manager</h2>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => handleCheckbox(task.id)}
            />
            <span>{task.title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
