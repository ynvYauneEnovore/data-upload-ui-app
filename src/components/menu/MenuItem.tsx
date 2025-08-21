import React from "react";
import { NavLink } from "react-router-dom";
import { MenuItem as MenuItemProps } from "./models/MenuItem.interface";

const MenuItem: React.FC<MenuItemProps> = ({ title, to, end = false }) => {
  return (
    <div className="menu-item">
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
          `flex items-center gap-2.5 px-2.5 py-2 rounded-md transition-colors ${
            isActive
              ? "bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-white"
              : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
          }`
        }
        tabIndex={0}
      >
        {({ isActive }) => (
          <>
            <span className="menu-bullet hidden w-1 h-1 rounded-full bg-current/60"></span>
            <span className={isActive ? "text-neutral-900 dark:text-white" : "text-neutral-400"}>•</span>
            <span className="menu-title text-sm font-medium">{title}</span>
          </>
        )}
      </NavLink>
    </div>
  );
};

export default MenuItem;
