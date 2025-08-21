import React from "react";
import { MenuSection as MenuSectionProps } from "./models/MenuSection.interface";

const MenuSection: React.FC<MenuSectionProps> = ({
  title,
  icon,
  isOpen,
  onToggle,
  children,
}) => {
  return (
    <div
      className={`menu-item ${isOpen ? "show" : ""}`}
      data-menu-item-toggle="accordion"
      data-menu-item-trigger="click"
    >
      <div
        className="menu-link flex items-center grow cursor-pointer gap-2.5 px-2.5 py-2 rounded-md transition-colors text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-white"
        tabIndex={0}
      >
        <span className="menu-icon items-start w-[20px] text-neutral-400 dark:text-neutral-400">
          <i className={`ki-filled ${icon} text-lg`}></i>
        </span>
        <span className="menu-title text-sm font-medium relative group">
          {title}
          <span className="absolute bottom-0 left-0 block w-0 h-px bg-neutral-900/30 dark:bg-white/30 transition-all duration-300 group-hover:w-full"></span>
        </span>
        <span className="menu-arrow w-[20px] shrink-0 justify-end ml-auto text-neutral-500 dark:text-neutral-500">
          <i className="ki-filled ki-plus text-2xs menu-item-show:hidden"></i>
          <i className="ki-filled ki-minus text-2xs hidden menu-item-show:inline-flex"></i>
        </span>
      </div>
      <div className="menu-accordion gap-1 pl-2">
        {children}
      </div>
    </div>
  );
};

export default MenuSection;
