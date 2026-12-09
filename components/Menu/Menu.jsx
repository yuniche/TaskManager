import React, { useState } from "react";
import MenuSection from "../MenuSection/MenuSection";
import MenuItem from "./MenuItem/MenuItem";
import "./Menu.css";
import { GrFolder } from "react-icons/gr";
import Button from "../Button/Button";
import IconLabel from "../IconLabel/IconLabel";
import { createProject } from "../../src/utils/createProject";

const Menu = (props) => {
  const {
    selectedMenuItem,
    systemItems,
    setSelected,
    filterTasks,
    tasks,
    projects,
    actionsProject,
  } = props;
  const { addProject, updateProject, deleteProject } = actionsProject;
  // const [searchInput, setsearchInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const handleAddProject = (title) => {
    if (title.length <= 10) {
      console.log(title.length);
      const newProject = createProject({ title });
      addProject(newProject);
      setEditingId(newProject.id);
    }
  };
  return (
    <aside
      className="menu container scrollable panel"
      onMouseEnter={(e) => e.currentTarget.classList.add("hovered")}
      onMouseLeave={(e) => e.currentTarget.classList.remove("hovered")}
    >
      <h2>
        {/* <IconLabel icon="menu" label="To Do List" /> */}
        {'To Do List'}
      </h2>
      <nav className="menu-items">
        {/* <form>
          <input
            autoComplete="off"
            onChange={(event) => setsearchInput(event.target.value)}
            value={searchInput}
            name="searchInput"
            placeholder="Поиск"
            className="search"
          />
        </form> */}
        <MenuSection className="menu-items-section">
          {systemItems.map((item) => (
            <MenuItem
              key={item.id}
              item={{
                ...item,
                type: "system",
                tasksCount: filterTasks(tasks, { type: "system", id: item.id })
                  .length,
              }}
              setSelected={setSelected}
              isActive={
                selectedMenuItem.type === "system" &&
                selectedMenuItem.id === item.id
              }
            />
          ))}
        </MenuSection>
        <MenuSection
          title="Проекты"
          addMenuItem={handleAddProject}
          className="menu-items-section"
        >
          {projects.map((project) => (
            <MenuItem
              key={project.id}
              isEditing={editingId === project.id}
              setEditingId={setEditingId}
              updateProjectTitle={(title) =>
                updateProject(project.id, { title: title })
              }
              deleteProject={deleteProject}
              item={{
                ...project,
                type: "project",
                tasksCount: filterTasks(tasks, {
                  type: "project",
                  id: project.id,
                }).length,
              }}
              setSelected={setSelected}
              isActive={
                selectedMenuItem.type === "project" &&
                selectedMenuItem.id === project.id
              }
            />
          ))}
        </MenuSection>
        <MenuSection title="Метки" className="menu-items-section"></MenuSection>
      </nav>
    </aside>
  );
};

export default Menu;
