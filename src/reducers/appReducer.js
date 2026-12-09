export const appReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [action.payload.task, ...state.tasks],
        selectedTaskId: action.payload.task.id,
      };
    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.id),
        selectedTaskId:
          state.selectedTaskId === action.payload.id
            ? null
            : state.selectedTaskId,
      };
    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates }
            : task,
        ),
      };
    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, completed: !task.completed }
            : task,
        ),
      };
    case "ADD_PROJECT":
      return {
        ...state,
        projects: [action.payload.project, ...state.projects],
        selectedMenuItem: { id: action.payload.project.id, type: "project" },
      };
    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter(
          (project) => project.id !== action.payload.id,
        ),
        tasks: state.tasks.map((task) =>
          task.projectId === action.payload.id
            ? { ...task, projectId: null }
            : task,
        ),
        selectedMenuItem:
          state.selectedMenuItem.id === action.payload.id
            ? { type: "system", id: "all" }
            : state.selectedMenuItem,
      };
    case "UPDATE_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.id
            ? { ...project, ...action.payload.updates }
            : project,
        ),
      };
    case "SET_SELECTED_TASK_ID":
      return {
        ...state,
        selectedTaskId: action.payload.id,
      };
    case "SET_SELECTED_MENU_ITEM":
      return {
        ...state,
        selectedMenuItem: action.payload.item,
        selectedTaskId: null,
      };
    //   case "": return {};
    default:
      return state;
  }
};
