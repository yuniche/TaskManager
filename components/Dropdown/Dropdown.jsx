import React, { useEffect, useRef, useState } from "react";
import "./Dropdown.css";
import Button from "../Button/Button";
import { ICONS } from "../../src/assets/icons";

const Dropdown = (props) => {
  const {
    isRound = false,
    onSelect,
    options,
    title,
    sideOpen = "right",
    isSelect = false,
    selected = null,
    className = "",
  } = props;
  const [isOpen, setIsOpen] = useState(false);

  const Icon = ICONS["down"];

  const targetOptionRef = useRef(null);

  useEffect (() => {
    targetOptionRef.current?.scrollIntoView({block: "nearest", inline: "nearest"})
  }, [isOpen, selected])

  return (
    <div
      className={`dropdown ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <Button
        className={`dropdown-title ${isOpen && "dropdown-open"}`}
        variant={`ghost ${isRound && "button-round"}`}
        type="button"
        onClick={() => (isOpen ? setIsOpen(false) : setIsOpen(true))}
      >
        <span className="dropdown-title-content">{title}</span>

        {isSelect && <Icon />}
      </Button>
      {isOpen && (
        <ul
          className={`options scrollable options-${sideOpen} ${isSelect && "dropdown-select"}`}
        >
          {options.map((option) => (
            <li
              ref={selected === option.id ? targetOptionRef : null}
              key={option.id}
              className=""
            >
              <Button
                className={`truncate options--item ${selected === option.id && "options--item-selected"}`}
                variant="ghost"
                onClick={() => {
                  onSelect(option);
                  setIsOpen(false);
                }}
              >
                {option.title}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
