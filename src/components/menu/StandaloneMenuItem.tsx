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
        className={({ isActive }) =>
          `menu-label gap-[10px] pl-[10px] pr-[10px] py-[6px] border ${
            isActive
              ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-danger-800 dark:text-gray-200"
              : "border-transparent text-blue-50 hover:bg-[#B7402A] dark:hover:bg-coal-300 hover:text-white dark:hover:text-white dark:hover:border-gray-100 hover:rounded-lg"
          }`
        }
        tabIndex={0}
      >
        {({ isActive }) => (
          <>
            <span
              className={`menu-icon items-start w-[20px] transition-all duration-300 ${
                isActive
                  ? "text-[#D94F38] dark:text-gray-200"
                  : "text-blue-50 dark:text-gray-400"
              }`}
            >
              <i className={`ki-filled ${icon} text-lg`}></i>
            </span>
            <span
              className={`menu-title text-sm font-semibold ${
                isActive
                  ? "text-[#D94F38] dark:text-gray-200"
                  : "text-blue-50 dark:text-gray-400"
              }`}
            >
              {title}
            </span>
          </>
        )}
      </NavLink>
    </div>
  );
};

export default StandaloneMenuItem;
