// import React, { useState } from "react";
import Button from "../Button/Button";
import "./Input.css";

const Input = ({
  title,
  error,
  variant,
  className = "",
  textarea = false,
  ...props
}) => {
  const Component = textarea ? "textarea" : "input";

  return (
    <div className={`input ${className}`}>
      {title && <label className="input__label">{title}</label>}

      <Component
        className={`input__field ${className} ${variant} ${textarea ? "input__field--textarea" : ""}`}
        {...props}
      />

      {error && <span className="input__error">{error}</span>}
    </div>
  );
};

export default Input;
