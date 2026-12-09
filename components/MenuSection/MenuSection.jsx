import React, { useState } from "react";
import "./MenuSection.css";
import IconLabel from "../IconLabel/IconLabel";
import Button from "../Button/Button";
import { ICONS } from "../../src/assets/icons";
import MenuRow from "../MenuRow/MenuRow";

const Icon = ICONS["plus"];

const MenuSection = (props) => {
  const { title = null, addMenuItem, children, className = "" } = props;
  const [isOpen, setIsOpen] = useState(true);
  return (
    <section className={`menu-section ${className}`}>
      {title && (
        <div
          onClick={() => setIsOpen(prev=> !prev)}
          className={`cursor-pointer `}
        >
          <MenuRow
            className="menu-section-label"
            icon={isOpen?"down":"next"}
            label={title}
            right={
              <Button
                variant={"ghost"}
                className="item--add"
                onClick={(e) => {e.stopPropagation();
                  addMenuItem("")}}
              >
                <Icon />
              </Button>
            }
          />
        </div>
      )}
      {isOpen && (
        <ul className={` ${title && "projects-list"}`}>{children}</ul>
      )}
    </section>
  );
};

export default MenuSection;
