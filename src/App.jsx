import Menu from "../components/Menu/Menu";
import TaskPanel from "../components/TaskPanel/TaskPanel";
import "./App.css";
import TaskDetails from "../components/TaskDetails/TaskDetails";
import { filterTasks } from "./utils/filterTasks";
import { systemItems } from "./constants/systemItems";
// import { useLocalStorage } from "./hooks/useLocalStorage";
import { defaultProjects, defaultTasks } from "./constants/defaultData";
import { createTask } from "./utils/createTask";
import { LIMITS } from "./constants/limits";
import { useTaskManagerState } from "./hooks/useTaskManagerState";

const App = () => {
  const initState = {
    tasks: defaultTasks,
    projects: defaultProjects,
    selectedTaskId: defaultTasks[0]?.id ?? null,
    selectedMenuItem: {
      type: "system",
      id: "all",
    },
  };
  const { state, taskActions, actionsProject, selectTaskId, selectMenuItem } =
    useTaskManagerState(initState);

  const { tasks, projects, selectedTaskId, selectedMenuItem } = state;
  const handleAddTask = (taskTitle) => {
    const clearTitle = taskTitle.trim();
    if (clearTitle.length > LIMITS.task.title || !clearTitle) return false;
    const newTask = createTask({
      title: clearTitle,
      projectId:
        state.selectedMenuItem.type === "project"
          ? state.selectedMenuItem.id
          : null,
    });
    taskActions.addTask(newTask);
    return true;
  };
  const selectedTasks = filterTasks(state.tasks, state.selectedMenuItem);
  return (
    <div className="mainPage">
      <Menu
        selectedMenuItem={selectedMenuItem}
        setSelected={selectMenuItem}
        projects={projects}
        tasks={tasks}
        systemItems={systemItems}
        filterTasks={filterTasks}
        actionsProject={actionsProject}
      />
      <TaskPanel
        project={projects.find((project) => selectedMenuItem.id === project.id)}
        selectedTaskId={selectedTaskId}
        tasks={selectedTasks}
        taskActions={{ handleAddTask, toggleTask: taskActions.toggleTask }}
        actionsProject={actionsProject}
        setSelectedTaskId={selectTaskId}
        isProject={selectedMenuItem.type === "project"}
        taskGroup={
          state.selectedMenuItem
            ? state.selectedMenuItem.type === "system"
              ? systemItems.find((item) => item.id === selectedMenuItem.id)
              : state.projects.find((proj) => proj.id === selectedMenuItem.id)
            : systemItems[0]
        }
      />
      {state.selectedTaskId && (
        <TaskDetails
          taskActions={{
            deleteTask: taskActions.deleteTask,
            updateTask: taskActions.updateTask,
          }}
          projects={projects}
          task={state.tasks.find((task) => task.id === selectedTaskId) || null}
        />
      )}
    </div>
  );
};

export default App;
