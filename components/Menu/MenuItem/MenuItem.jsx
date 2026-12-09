import "./MenuItem.css";
import Button from "../../Button/Button";
import { ICONS } from "../../../src/assets/icons";
import IconLabel from "../../IconLabel/IconLabel";
import MenuRow from "../../MenuRow/MenuRow";
import Input from "../../Input/Input";
import Editable from "../../Editable/Editable";
import { LIMITS } from "../../../src/constants/limits";

const MenuItem = (props) => {
  const {
    item,
    setSelected,
    isActive,
    isEditing,
    setEditingId,
    updateProjectTitle,
    deleteProject,
    className = '',
  } = props;

  const changeProjectTitle = (newTitle) => { // убрать наверх
    const clearTitle = newTitle.trim();
    if (clearTitle.length) {
      updateProjectTitle(clearTitle);
      setSelected({ type: "project", id: item.id });
    } else if (!item.title) deleteProject(item.id);
  };

  return (
    <li
    className={`${className}`}
      onDoubleClick={() => {
        setEditingId(item.id);
      }}
    >
      <Button
        onClick={() => setSelected({ type: item.type, id: item.id })}
        variant={"ghost"}
        className={`cursor-pointer menu-item ${isActive ? "menu-item-active" : ""}`}
      >
        <MenuRow
          icon={item.icon}
          label={
            <Editable
              isEditing={isEditing}
              value={item.title}
              onSave={(value) => {
                changeProjectTitle(value);
                setEditingId(null);
              }}
              validate={(value) => value.length <= LIMITS.project.title}
            />
          }
          right={
            <div className={`counter ${isActive ? "menu-item-active" : ""}`}>
              {item.tasksCount}
            </div>
          }
        />
      </Button>
    </li>
  );
};

export default MenuItem;
