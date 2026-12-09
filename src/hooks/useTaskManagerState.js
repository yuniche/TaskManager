import { useReducer } from "react";
import { appReducer } from "../reducers/appReducer";

export const useTaskManagerState = (initState) => {
  const [state, dispatch] = useReducer(appReducer, initState);

  const addTask = (task) => {
    dispatch({ type: "ADD_TASK", payload: { task } });
  };
  const deleteTask = (id) => {
    dispatch({ type: "DELETE_TASK", payload: { id } });
  };
  const updateTask = (id, updates) => {
    dispatch({
      type: "UPDATE_TASK",
      payload: { id, updates },
    });
  };
  const toggleTask = (id) => {
    dispatch({ type: "TOGGLE_TASK", payload: { id } });
  };
  const addProject = (project) => {
    dispatch({ type: "ADD_PROJECT", payload: { project } });
  };
  const deleteProject = (id) => {
    dispatch({ type: "DELETE_PROJECT", payload: { id } });
  };
  const updateProject = (id, updates) => {
    dispatch({ type: "UPDATE_PROJECT", payload: { id, updates } });
  };

  const selectTaskId = (id) => {
    dispatch({ type: "SET_SELECTED_TASK_ID", payload: { id } });
  };
  const selectMenuItem = (item) => {
    dispatch({ type: "SET_SELECTED_MENU_ITEM", payload: { item } });
  };

  return {
    state,
    taskActions: {
      addTask,
      deleteTask,
      updateTask,
      toggleTask,
    },

    actionsProject: {
      addProject,
      deleteProject,
      updateProject,
    },
    selectTaskId,
    selectMenuItem,
  };
};
