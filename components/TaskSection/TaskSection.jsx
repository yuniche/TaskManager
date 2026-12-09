import React, { useState } from "react";
import ToDoItem from "../ToDoItem/ToDoItem";
import "./TaskSection.css"
import IconLabel from "../IconLabel/IconLabel";

const TaskSection = (props) => {
  const { title, tasks, toggleTask, setSelectedTaskId, selectedTaskId, isOpenDefault, } = props;

  const [isOpen, setIsOpen] = useState(isOpenDefault);

  return (
    <section className={`task-section `}>
      <IconLabel className={`cursor-pointer section-title ${isOpen&&"task-section-open"}`} icon={isOpen?"down":"next"} label={title} onClick={() => setIsOpen(prev=> !prev)}/>
      {isOpen&&(<ul>
        {tasks.map((task) => (
          <ToDoItem key={task.id} task={task} toggleTask={toggleTask} setSelectedTaskId={setSelectedTaskId} isActive={selectedTaskId===task.id}/>
        ))}
      </ul>)}
    </section>
  );
};

export default TaskSection;
