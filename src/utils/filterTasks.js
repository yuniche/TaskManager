 export function filterTasks(tasks, config) {
    if (config.type === "system") {
      switch (config.id) {
        case "all":
          return tasks;
        case "today": {
          const today = new Date().toDateString();
          return tasks.filter(
            (task) => task.deadline.toDateString() === today,
          );
        }
        case "completed":
          return tasks.filter((task) => task.completed);
        case "important":
          return tasks.filter((task) => task.priority === 1);
        default:
          return [];
      }
    }
    if (config.type === "project") {
      return tasks.filter((task) => task.projectId === config.id);
    }
    if (config.type === "tags") {
      return tasks.filter((task) => task.projectId === config.id);
    }
    return [];
  };