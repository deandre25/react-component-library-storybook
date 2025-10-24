import React, { useEffect } from "react";
import type { SidebarMenuProps, MenuItem } from "../../../types";
import "./SidebarMenu.styles.css";

export function SidebarMenu({
  open,
  onClose,
  items,
  title = "Menu",
  activeItemId,
  onItemClick,
}: SidebarMenuProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div
      className="rc-sidebar-backdrop"
      onClick={() => onClose()}
    >
      <aside
        className="rc-sidebar"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sidebar-title"
      >
        <div className="rc-sidebar-header">
          <h2 id="sidebar-title" className="rc-sidebar-title">{title}</h2>
          <button
            className="rc-sidebar-close"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label="Close menu"
            type="button"
          >
            ×
          </button>
        </div>
        
        <nav>
          <ul>
            {items.map((item) => (
              <NavItem 
                key={item.id} 
                item={item} 
                activeItemId={activeItemId}
                onItemClick={onItemClick}
              />
            ))}
          </ul>
        </nav>
      </aside>
    </div>
  );
}

function NavItem({ 
  item, 
  activeItemId, 
  onItemClick 
}: { 
  item: MenuItem; 
  activeItemId?: string;
  onItemClick?: (itemId: string) => void;
}) {
  const [expanded, setExpanded] = React.useState(false);
  const hasChildren = item.children && item.children.length > 0;
  const isActive = activeItemId === item.id;

  const handleClick = () => {
    if (hasChildren) {
      setExpanded(!expanded);
    } else {
      onItemClick?.(item.id);
    }
  };

  return (
    <li className="rc-nav-item">
      <div 
        className={`rc-nav-row ${expanded ? "expanded" : ""} ${isActive ? "active" : ""}`}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
          }
        }}
        aria-expanded={hasChildren ? expanded : undefined}
        aria-current={isActive ? "page" : undefined}
      >
        <span>
          {item.icon && <span>{item.icon}</span>}
          {item.label}
        </span>
        {hasChildren && (
          <span className="rc-nav-icon">▶</span>
        )}
      </div>
      
      {hasChildren && (
        <ul className={`rc-sublist ${expanded ? "expanded" : ""}`}>
          {item.children!.map((child: MenuItem) => (
            <li 
              key={child.id} 
              className={`rc-subitem ${activeItemId === child.id ? "active" : ""}`}
              onClick={() => onItemClick?.(child.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onItemClick?.(child.id);
                }
              }}
              aria-current={activeItemId === child.id ? "page" : undefined}
            >
              {child.icon && <span>{child.icon}</span>}
              {child.label}
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default SidebarMenu;
