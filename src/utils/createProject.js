export const createProject = ({
  id = crypto.randomUUID(),
  title = "",
  description = "",
  icon = "folder",
} = {}) => ({
  id,
  title,
  description,
  icon,
});
