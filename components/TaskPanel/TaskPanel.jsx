import React, { useMemo, useState } from "react";
import TaskList from "../TaskList/TaskList";
import Input from "../Input/Input";
import Dropdown from "../Dropdown/Dropdown";
import "./TaskPanel.css";
import { GrSort, GrMoreVertical, GrAdd } from "react-icons/gr";
import Button from "../Button/Button";
import { sortOptions } from "../../src/constants/sortOptions";
import { sortTasks } from "../../src/utils/sortTasks";
import IconLabel from "../IconLabel/IconLabel";

const TaskPanel = (props) => {
  const {
    project,
    isProject,
    taskGroup,
    tasks,
    setSelectedTaskId,
    taskActions,
    actionsProject,
    selectedTaskId,
  } = props;
  const { deleteProject, updateProject } = actionsProject;
  const { handleAddTask, toggleTask } = taskActions;

  const [sortType, setSortType] = useState("byDate");
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const sortedTasks = useMemo(() => {
    return sortTasks(tasks, sortType);
  }, [tasks, sortType]);

  const projectOptions = [
    {
      id: "changeProjectTitle",
      title: "Переименовать",
      action: () => setIsEditingTitle(true),
    },
    {
      id: "deleteProject",
      title: "Удалить",
      action: () => deleteProject(taskGroup.id),
    },
  ];
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newProjectTitle, setNewProjectTitle] = useState(
    project ? project.title : "",
  );

  const formSubmit = (event) => {
    event.preventDefault();
    const cleanNewTitle = newTaskTitle.trim();
    if (cleanNewTitle) {
      handleAddTask(cleanNewTitle);
      setNewTaskTitle("");
    }
  };

  const changeProjectTitle = (newTitle) => {
    const clearTitle = newTitle.trim();
    if (clearTitle.length) {
      updateProject(taskGroup.id, { title: clearTitle });
    }
  };

  return (
    <section
      className={`container task-panel ${selectedTaskId ? "" : "full-width"}`}
      onMouseEnter={(e) => e.currentTarget.classList.add("hovered")}
      onMouseLeave={(e) => e.currentTarget.classList.remove("hovered")}
    >
      <div className="project-info">
        <div className="project-header">
          <div className="project-header-info">
            <IconLabel
              className="task-panel__title"
              icon={taskGroup.icon}
              label={
                isEditingTitle ? (
                  <Input
                    autoFocus
                    variant={"ghost"}
                    value={newProjectTitle}
                    onChange={(e) => {
                      if (e.target.value.length <= 15)
                        setNewProjectTitle(e.target.value);
                    }}
                    onBlur={() => {
                      changeProjectTitle(newProjectTitle);
                      setIsEditingTitle(null);
                    }}
                  />
                ) : (
                  taskGroup.title
                )
              }
            />
            <p>
              {sortedTasks.filter((task) => task.completed).length}/{" "}
              {sortedTasks.length}
            </p>
          </div>
          <div className="project-header__controls">
            <Dropdown
              isRound={true}
              selected={sortType}
              sideOpen="left"
              onSelect={(option) => {
                setSortType(option.id);
              }}
              options={sortOptions}
              title={<GrSort />}
            />
            {isProject && (
              <Dropdown
                isRound={true}
                sideOpen="left"
                onSelect={(option) => option.action()}
                options={projectOptions}
                title={<GrMoreVertical />}
              />
            )}
          </div>
        </div>
        {project && (
          <Input
            textarea={true}
            className="project-description"
            name="taskDescription"
            placeholder="Добавить описание..."
            variant={"ghost"}
            value={project.description}
            onChange={(e) =>
              updateProject(project.id, { description: e.target.value })
            }
          />
        )}
      </div>
      <form className="task-panel__add-task" onSubmit={formSubmit}>
        <Input
          autoComplete="off"
          name="addTask"
          placeholder="Введите задачу..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <Button variant="primary" type="submit">
          <GrAdd />
        </Button>
      </form>

      <TaskList
        selectedTaskId={selectedTaskId}
        tasks={sortedTasks}
        toggleTask={toggleTask}
        setSelectedTaskId={setSelectedTaskId}
        sections={
          isProject ? ["inProgress", "completed"] : taskGroup.taskSections
        }
      />
    </section>
  );
};

export default TaskPanel;
