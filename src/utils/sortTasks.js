export function sortTasks(tasks, sortType) {
  const sortedTasks = [...tasks];
  sortedTasks.sort((a, b) => {
    switch (sortType) {
      case "byDate":
        return b.dateCreation - a.dateCreation;
      case "byAlphabet":
        return a.title.localeCompare(b.title);
      case "byPriority":
        return b.priority - a.priority;
      case "byDeadline":
        return b.deadline - a.deadline;
      default:
        return 0;
    }
  });
  return sortedTasks
}
