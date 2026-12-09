import React from "react";
import "./IconLabel.css";
import { ICONS } from "../../src/assets/icons";

const IconLabel = ({icon, label, className="", ...props}) => {
  const Icon = ICONS[icon];
  return (
    <span className={`icon-label ${className}`} {...props}>
      <Icon className="icon" />
      <span className="truncate label">{label}</span>
    </span>
  );
};

export default IconLabel;
