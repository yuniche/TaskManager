import React from "react";
import "./TaskItem.css"
import { timeLeft } from "../../src/utils/timeLeft";

const TaskItem = (props) => {
  const { task, toggleTask, setSelectedTaskId, isActive, className = '', } = props;

  return (
    <li>
      <article className={`task ${isActive?"task--active": ""} ${className}`} type="button" onClick={() => setSelectedTaskId(task.id)}>
          <input
          className="task-checkbox"
            id={task.id}
            type="checkbox"
            checked={task.completed}
            onChange={(e) => {e.preventDefault();
              toggleTask(task.id)}}
          />
          <label className="truncate">{task.title}</label>
          <p className="task__deadline">{timeLeft(task.deadline)}</p>
      </article>
    </li>
  );
};

export default TaskItem;
