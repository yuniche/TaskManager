import { useReducer, useState } from "react";
import Menu from "../components/Menu/Menu";
import TaskPanel from "../components/TaskPanel/TaskPanel";
import "./App.css";
import TaskDetails from "../components/TaskDetails/TaskDetails";
import { filterTasks } from "./utils/filterTasks";
import { createActions } from "./utils/createActions";
import { systemItems } from "./constants/systemItems";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { defaultProjects, defaultTasks } from "./constants/defaultData";
import { createTask } from "./utils/createTask";
import { appReducer } from "./reducers/appReducer";
import { LIMITS } from "./constants/limits";

const App = () => {
  const initState = {
    tasks: defaultTasks,
    projects: defaultProjects,
    selectedTaskId: defaultTasks[0]?.id ?? null,
    selectedMenuItem: {
    type: "system",
    id: "all",
  },
  }
  const [state, dispatch] = useReducer(appReducer, initState);
  
  // const [projects, setProjects] = useLocalStorage("projects", defaultProjects);

  // const [tasks, setTasks] = useLocalStorage("tasks", defaultTasks, ['dateCreation', 'deadline']);
  // const [selectedTaskId, setSelectedTaskId] = useState(() => tasks[0]?.id ?? null);
  // const [selectedMenuItem, setSelectedMenuItem] = useState({
  //   type: "system",
  //   id: "all",
  // });

  // const {
  //   addItem: addProject,
  //   deleteItem: deleteProject,
  //   updateItem: updateProject,
  // } = createActions(setProjects);

  // const {
  //   addItem: addTask,
  //   deleteItem: deleteTask,
  //   updateItem: updateTask,
  // } = createActions(setTasks);
  // const toggleTask = (id) => {
  //   setTasks((prevTasks) =>
  //     prevTasks.map((task) =>
  //       task.id === id ? { ...task, completed: !task.completed } : task,
  //     ),
  //   );
  // };
  // const handleDeleteProject = (id) => {
  //   deleteProject(id);
  //   setTasks((prev) =>
  //     prev.map((task) =>
  //       task.projectId === id ? { ...task, projectId: null } : task,
  //     ),
  //   );
  //   setSelectedMenuItem({ type: "system", id: "all" });
  // };
  // const handleDeleteTask = (id) => {
  //   deleteTask(id);
  //   setSelectedTaskId(null);
  // };
  const handleAddTask = (taskTitle) => {
    const clearTitle = taskTitle.trim();
    if (clearTitle.length > LIMITS.task.title || !clearTitle) return false;
      const newTask = createTask({
        title: clearTitle,
        projectId:
          state.selectedMenuItem.type === "project" ? state.selectedMenuItem.id : null,
      });
    dispatch({type: "ADD_TASK", payload: {task: newTask}});
    return true;
  };
  const selectedTasks = filterTasks(state.tasks, state.selectedMenuItem);
  // useEffect(() => {
  //   localStorage.setItem("tasks", JSON.stringify(tasks));
  // }, [tasks]);
  // useEffect(() => {
  //   tasks.map((t) => {const a = new Date(t.deadline); a.setHours(23, 59, 59, 999);
  //     updateTask(t.id, {deadline: a})})
  // }, []);
  return (
    <div className="mainPage">
      <Menu
        selectedMenuItem={state.selectedMenuItem}
        setSelected={(item) => {
          dispatch({type: "SET_SELECTED_MENU_ITEM", payload: {item}});
          // setSelectedMenuItem(item);
          // dispatch({type: "SET_SELECTED_TASK_ID", payload: {id: null}});
        }}
        projects={state.projects}
        tasks={state.tasks}
        systemItems={systemItems}
        filterTasks={filterTasks}
        actionsProject={{ addProject, updateProject, deleteProject }}
      />
      <TaskPanel
        project={state.projects.find((project) => state.selectedMenuItem.id === project.id)}
        selectedTaskId={state.selectedTaskId}
        tasks={selectedTasks}
        taskActions={{ handleAddTask, toggleTask }}
        actionsProject={{ deleteProject: handleDeleteProject, updateProject }}
        setSelectedTaskId={setSelectedTaskId}
        isProject={state.selectedMenuItem.type === "project"}
        taskGroup={
          state.selectedMenuItem
            ? state.selectedMenuItem.type === "system"
              ? systemItems.find((item) => item.id === state.selectedMenuItem.id)
              : state.projects.find((proj) => proj.id === state.selectedMenuItem.id)
            : systemItems[0]
        }
      />
      {state.selectedTaskId && (
        <TaskDetails
          taskActions={{ deleteTask: handleDeleteTask, updateTask }}
          projects={state.projects}
          task={state.tasks.find((task) => task.id === state.selectedTaskId) || null}
        />
      )}
    </div>
  );
};

export default App;
