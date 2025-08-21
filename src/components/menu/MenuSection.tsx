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
        className="menu-link flex items-center grow cursor-pointer border border-transparent gap-[10px] pl-[10px] pr-[10px] py-[6px]"
        tabIndex={0}
      >
        <span className="menu-icon items-start text-blue-50 dark:text-gray-400 w-[20px]">
          <i className={`ki-filled ${icon} text-lg`}></i>
        </span>
        <span className="menu-title text-sm font-semibold text-blue-50 menu-item-active:text-primary menu-link-hover:text-blue-50 relative group">
          {title}
          <span className="absolute bottom-0 left-0 block w-0 h-[2px] bg-emerald-50 transition-all duration-300 group-hover:w-full"></span>
        </span>
        <span className="menu-arrow text-gray-400 w-[20px] shrink-0 justify-end ml-1 mr-[-10px]">
          <i className="ki-filled ki-plus text-2xs menu-item-show:hidden"></i>
          <i className="ki-filled ki-minus text-2xs hidden menu-item-show:inline-flex"></i>
        </span>
      </div>
      <div className="menu-accordion gap-0.5 pl-[10px] relative before:absolute before:left-[20px] before:top-0 before:bottom-0 before:border-l before:border-gray-200">
        {children}
      </div>
    </div>
  );
};

export default MenuSection;
