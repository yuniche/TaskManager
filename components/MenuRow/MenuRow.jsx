import React from "react";
import "./MenuRow.css";
import IconLabel from "../IconLabel/IconLabel";

const MenuRow = ({ icon, label, right, className="" }) => {
  return (
    <div className={`menu-row ${className}`}>
      <IconLabel icon={icon} label={label} />
      {<div className="menu-row-right">{right}</div>}
    </div>
  );
};

export default MenuRow;
