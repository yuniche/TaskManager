import React, { useState } from "react";
import Input from "../Input/Input";

const Editable = (props) => {
  const { isEditing, value, onSave, validate = null } = props;

  const [inputValue, setInputValue] = useState(value);

  const handleChange = (e) => {
    const newValue = e.target.value;
    if (!validate || validate(newValue)) 
        setInputValue(newValue);
  };
  return (
    <>
      {isEditing ? (
        <Input
          autoFocus
          variant={"ghost"}
          value={inputValue}
          onChange={(e) => handleChange(e)}
          onBlur={() => onSave(inputValue)}
        />
      ) : (
        <span>{value}</span>
      )}
    </>
  );
};

export default Editable;
