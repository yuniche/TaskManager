import React from "react";
import TaskSection from "../TaskSection/TaskSection";
import "./TaskList.css";
import { taskSections } from "../../src/constants/systemItems";

const TaskList = (props) => {
  const {
    tasks,
    toggleTask,
    setSelectedTaskId,
    selectedTaskId,
    sections,
  } = props;
  return (
    <div className={`list `}>
      {sections.map((sectionId) => {
        const section = taskSections.find((item) => item.id === sectionId);
        return (
          <TaskSection
            isOpenDefault={section.isOpenDefault}
            title={section.title}
            tasks={tasks.filter(section.filter)}
            toggleTask={toggleTask}
            setSelectedTaskId={setSelectedTaskId}
            selectedTaskId={selectedTaskId}
          />
        );
      })}
    </div>
  );
};

export default TaskList;
