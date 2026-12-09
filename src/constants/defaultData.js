import { createProject } from "../utils/createProject";
import { createTask } from "../utils/createTask";

export const defaultProjects = [
  createProject({ title: "Мое" }),
  createProject({ title: "Игры" }),
];

export const defaultTasks = [
  createTask({
    title: "Приготовить ужин",
  }),
  createTask({
    dateCreation: new Date(Date.now() - 24 * 60 * 60 * 1000),
    title: "Убрать комнату",
    priority: 1,
    projectId: defaultProjects[0].id,
  }),
  createTask({
    dateCreation: new Date(Date.now() - 2),
    title: "Сделать дейлики в геншине",
    priority: 1,
    completed: true,
    projectId: defaultProjects[1].id,
  }),
  createTask({
    title: "Попить колу",
  }),
];
