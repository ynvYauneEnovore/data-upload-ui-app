import React, { useEffect, useState } from "react";

type SidebarHeaderProps = {
  onToggle: () => void;
  collapsed: boolean;
};

const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  onToggle,
  collapsed,
}) => {
  return (
    <div
      className="hidden lg:flex items-center relative justify-between px-4 lg:px-6 py-3 shrink-0"
      id="sidebar_header"
    >
      <a href="/home" className="flex items-center gap-2">
        <img
          className="min-h-[30px] max-w-[140px] mt-2"
          src="/SnapBox.png"
          alt="Logo"
        />
      </a>

      <div className="flex items-center gap-2">
        <button
          onClick={onToggle}
          aria-expanded={!collapsed}
          aria-label="Toggle sidebar"
          className="focus-ring inline-flex items-center justify-center h-9 w-9 rounded-md border border-neutral-300 bg-neutral-50 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={`h-5 w-5 transition-transform duration-300 ${
              collapsed ? "rotate-180" : "rotate-0"
            }`}
          >
            <path
              fillRule="evenodd"
              d="M9.53 4.47a.75.75 0 010 1.06L5.06 10l4.47 4.47a.75.75 0 11-1.06 1.06l-5-5a.75.75 0 010-1.06l5-5a.75.75 0 011.06 0zm6 0a.75.75 0 010 1.06L11.06 10l4.47 4.47a.75.75 0 11-1.06 1.06l-5-5a.75.75 0 010-1.06l5-5a.75.75 0 011.06 0z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SidebarHeader;
