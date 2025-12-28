import React from "react";
import { ToggleButton } from "react-bootstrap";
import "./style.css";

export function FilterToggleButton({ label, isActive, onClick }) {
  return (
    <ToggleButton
      className={` custom-toggle ${isActive ? "active" : ""}`}
      id={`toggle-${label}`}
      type="checkbox"
      variant="outline-primary"
      checked={isActive}
      value="1"
      onChange={onClick}
    >
      {label}
    </ToggleButton>
  );
}

