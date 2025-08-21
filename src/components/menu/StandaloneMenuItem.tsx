import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { StandaloneMenuItem as StandaloneMenuItemProps } from "./models/StandaloneMenuItem.interface";

const StandaloneMenuItem: React.FC<StandaloneMenuItemProps> = ({
  title,
  to,
  end = false,
  icon,
}) => {
  const location = useLocation();

  return (
    <div className="menu-item">
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) => [
          "menu-label flex items-center gap-3 px-2.5 py-2 rounded-md transition-colors",
          isActive
            ? "bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-white"
            : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white",
        ].join(" ")}
        tabIndex={0}
      >
        {({ isActive }) => (
          <>
            <span className={`menu-icon items-start w-[20px] transition-colors ${
              isActive ? "text-neutral-900 dark:text-white" : "text-neutral-400"
            }`}>
              <i className={`ki-filled ${icon} text-lg`}></i>
            </span>
            <span className={`menu-title text-sm font-medium ${
              isActive ? "text-neutral-900 dark:text-white" : ""
            }`}>
              {title}
            </span>
          </>
        )}
      </NavLink>
    </div>
  );
}
;

export default StandaloneMenuItem;
