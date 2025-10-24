import React from "react";
import "./SidebarMenu.styles.css";

export interface SidebarTriggerProps {
  onClick: () => void;
  children?: React.ReactNode;
  className?: string;
}

export function SidebarTrigger({ 
  onClick, 
  children = "☰ Menu", 
  className = "" 
}: SidebarTriggerProps) {
  return (
    <button
      className={`rc-sidebar-trigger ${className}`}
      onClick={onClick}
      type="button"
      aria-label="Open menu"
    >
      {children}
    </button>
  );
}

export default SidebarTrigger;
