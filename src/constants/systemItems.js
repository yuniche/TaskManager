export const systemItems = Object.freeze([
  {
    title: "Все",
    id: "all",
    icon: "tasks",
    taskSections: ["inProgress", "completed"],
  },
  {
    title: "Сегодня",
    id: "today",
    icon: "schedule",
    taskSections: ["inProgress", "completed"],
  },
  {
    title: "Важные",
    id: "important",
    icon: "star",
    taskSections: ["inProgress", "completed"],
  },
  {
    title: "Архив",
    id: "completed",
    icon: "completedTasks",
    taskSections: ["completed", "overdue"],
  },
]);

export const taskSections = [
  {
    id: "completed",
    title: "Выполненныe",
    filter: (task) => task.completed,
    isOpenDefault: false,
  },
  {
    id: "inProgress",
    title: "В процессе",
    filter: (task) => !task.completed,
    isOpenDefault: true,
  },
  {
    id: "overdue",
    title: "Просроченные",
    filter: (task) => {
      task.deadline < (new Date())
    },
    isOpenDefault: false,
  },
];
