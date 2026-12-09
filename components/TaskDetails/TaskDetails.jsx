import { MONTHS, YEARS } from "../../src/constants/calendar";
import Button from "../Button/Button";
import DateSelect from "../DateSelect/DateSelect";
import Dropdown from "../Dropdown/Dropdown";
import Input from "../Input/Input";
import "./TaskDetails.css";

const priorities = [1, 2, 3];

const TaskDetails = (props) => {
  const { task, taskActions, projects } = props;
  const { deleteTask, updateTask } = taskActions;
  return (
    <aside className="task-details container panel">
      <h2 className="truncate">Задача</h2>
      {task && (
        <form className=" task-edit">
          <div>
            {/* <label>Название</label> */}
            <Input
              variant="ghost"
              name="editTaskTitle"
              placeholder=""
              value={task.title}
              onChange={(event) =>
                updateTask(task.id, { title: event.target.value })
              }
            />
          </div>
          <div>
            {/* <label>Описание</label> */}
            <Input
              textarea={true}
              className="task-description"
              name="editTaskDiscription"
              placeholder="Добавить описание..."
              value={task.description}
              onChange={(event) =>
                updateTask(task.id, { description: event.target.value })
              }
            />
          </div>
          <div className="group-form">
            <label>Проект</label>
            <Dropdown
            className="group-form-options"
              selected={task.projectId}
              isSelect={true}
              onSelect={(data) => updateTask(task.id, { projectId: data.id })}
              options={projects}
              title={
                projects.find((project) => project.id === task.projectId)
                  ?.title || "Нет"
              }
            />
          </div>
          <fieldset className="priority-group group-form">
            <label>Приоритет</label>
            <div className="group-content">
              {priorities.map((priority) => (
                <label key={priority} className="priority-button">
                  <input
                    type="radio"
                    name="priority"
                    value={priority}
                    checked={task.priority === priority}
                    onChange={() => updateTask(task.id, { priority })}
                  />
                  <span>{priority}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="group-form">
            <label>До</label>
            <DateSelect
            className="group-form-options"
              date={task.deadline}
              setNewDate={(newDeadline) =>
                updateTask(task.id, { deadline: newDeadline })
              }
            />
          </div>
          <fieldset>
            <legend>Метки</legend>
          </fieldset>
        </form>
      )}
      <Button
        variant={"secondary"}
        className="btn-deleteTask"
        type="button"
        onClick={() => deleteTask(task.id)}
      >
        Удалить
      </Button>
    </aside>
  );
};

export default TaskDetails;
