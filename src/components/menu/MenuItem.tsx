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
          `menu-link gap-[14px] pl-[10px] pr-[10px] py-[8px] border ${
            isActive
              ? "rounded-lg bg-secondary-active dark:bg-gray-800 dark:border-gray-700 text-blue-800 dark:text-gray-200 font-semibold"
              : "border-transparent text-blue-50 hover:bg-[#4c7fbd] dark:hover:bg-coal-300 dark:hover:text-blue-50 hover:rounded-lg dark:hover:border-gray-100"
          }`
        }
        tabIndex={0}
      >
        <span className="menu-bullet flex w-[6px] relative before:absolute before:top-0 before:size-[6px] before:rounded-full before:-translate-x-1/2 before:-translate-y-1/2 menu-item-active:before:bg-emerald-50 menu-item-hover:before:bg-emerald-50"></span>
        <span className="menu-title text-sm font-semibold menu-item-active:text-blue-800 menu-item-active:font-semibold">
          {title}
        </span>
      </NavLink>
    </div>
  );
};

export default MenuItem;
