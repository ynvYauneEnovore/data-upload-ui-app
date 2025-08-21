import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  MenuItem,
  MenuSection,
  SectionHeading,
  StandaloneMenuItem,
  SidebarHeader,
} from "./menu";
import { menuData } from "./menu/MenuData";

interface MenuState {
  isConfigOpen: boolean;
  isCrmOpen: boolean;
  isCustomer: boolean;
  [key: string]: boolean;
}

function Sidebar() {
  const location = useLocation();
  const currentPath = location.pathname;

  const [menuState, setMenuState] = useState<MenuState>(() => {
    const state: MenuState = {
      isConfigOpen: false,
      isCrmOpen: false,
      isCustomer: false,
    };

    Object.keys(state).forEach((key) => {
      const savedState = localStorage.getItem(
        `sidebar${key.charAt(0).toUpperCase() + key.slice(1)}`
      );
      if (savedState) {
        state[key] = JSON.parse(savedState);
      }
    });

    return state;
  });

  const [collapsed, setCollapsed] = useState<boolean>(() => {
    const saved = localStorage.getItem("sidebarCollapsed");
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    const shouldConfigOpen =
      currentPath.startsWith("/staffs") ||
      currentPath.startsWith("/roles") ||
      currentPath.startsWith("/companies") ||
      currentPath.startsWith("/businesses") ||
      currentPath.startsWith("/statistical-data");

    const shouldCrmOpen =
      currentPath.startsWith("/boards") ||
      currentPath.startsWith("/prospects") ||
      currentPath.startsWith("/calendar");

    const shouldCustomers =
      currentPath.startsWith("/customers/categories") ||
      currentPath.startsWith("/customers");

    const shouldsmallBox = currentPath.startsWith("/small-box");

    const shouldSales =
      currentPath.startsWith("/sales") ||
      currentPath.startsWith("/quotes") ||
      currentPath.startsWith("/pre-sale/office") ||
      currentPath.startsWith("/pre-sale/online");

    setMenuState((prevState) => ({
      ...prevState,
      isConfigOpen: shouldConfigOpen,
      isCrmOpen: shouldCrmOpen,
      isCustomer: shouldCustomers,
      isSmallBox: shouldsmallBox,
      isSales: shouldSales,
    }));

    localStorage.setItem("sidebarConfigOpen", JSON.stringify(shouldConfigOpen));
    localStorage.setItem("sidebarCrmOpen", JSON.stringify(shouldCrmOpen));
    localStorage.setItem(
      "sidebarCustomerOpen",
      JSON.stringify(shouldCustomers)
    );
    localStorage.setItem("sidebarSmallBoxOpen", JSON.stringify(shouldsmallBox));
    localStorage.setItem("sidebarSales", JSON.stringify(shouldSales));
  }, [currentPath]);

  useEffect(() => {
    localStorage.setItem("sidebarCollapsed", JSON.stringify(collapsed));
  }, [collapsed]);

  const handleToggle = (stateKey: keyof MenuState) => {
    setMenuState((prevState) => {
      const newState = {
        ...prevState,
        [stateKey]: !prevState[stateKey],
      };
      localStorage.setItem(
        `sidebar${
          String(stateKey).charAt(0).toUpperCase() + String(stateKey).slice(1)
        }`,
        JSON.stringify(newState[stateKey])
      );
      return newState;
    });
  };

  return (
    <>
      <div
        className={`fixed left-0 top-0 bottom-0 z-20 hidden lg:flex w-72 flex-col items-stretch shrink-0 bg-neutral-950 text-neutral-200 border-r border-neutral-800 shadow-xl shadow-black/30 transform transition-transform duration-300 ${collapsed ? "-translate-x-full" : "translate-x-0"}`}
        aria-hidden={collapsed}
      >
        <SidebarHeader onToggle={() => setCollapsed((c) => !c)} collapsed={collapsed} />

      <div
        className="flex grow shrink-0 py-5 pr-3 overflow-y-auto"
      >
        <div
          className="grow shrink-0 flex pl-2 lg:pl-5 pr-1 lg:pr-3 overflow-y-auto"
        >
          <div
            className="flex flex-col grow gap-1"
          >
            {menuData.sections.map((section, sectionIndex) => (
              <React.Fragment key={`section-${sectionIndex}`}>
                <SectionHeading title={section.heading} />
                {section.menus &&
                  section.menus.map((menu, menuIndex) => {
                    const stateKey = "stateKey" in menu ? menu.stateKey : null;
                    const isOpen = stateKey
                      ? menuState[stateKey as keyof MenuState]
                      : false;

                    return (
                      <MenuSection
                        key={`menu-${sectionIndex}-${menuIndex}`}
                        title={menu.title}
                        icon={menu.icon}
                        isOpen={isOpen}
                        onToggle={() =>
                          stateKey && handleToggle(stateKey as keyof MenuState)
                        }
                      >
                        {menu.items.map((item, itemIndex) => (
                          <MenuItem
                            key={`item-${sectionIndex}-${menuIndex}-${itemIndex}`}
                            title={item.title}
                            to={item.to}
                            end={item.end || false}
                          />
                        ))}
                      </MenuSection>
                    );
                  })}

                {section.standaloneItems &&
                  section.standaloneItems.map((item, itemIndex) => (
                    <StandaloneMenuItem
                      key={`standalone-${sectionIndex}-${itemIndex}`}
                      title={item.title}
                      icon={item.icon}
                      to={item.to}
                      end={"end" in item ? item.end : false}
                    />
                  ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
      </div>
      {collapsed && (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          aria-label="Open sidebar"
          className="hidden lg:inline-flex fixed left-3 top-4 z-20 h-9 w-9 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 text-neutral-300 hover:bg-neutral-800 hover:text-white shadow"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M14.47 4.47a.75.75 0 010 1.06L9.94 10l4.53 4.47a.75.75 0 11-1.06 1.06l-5-4.93a.75.75 0 010-1.06l5-4.93a.75.75 0 011.06 0z" clipRule="evenodd" />
          </svg>
        </button>
      )}
    </>
  );
}

export default Sidebar;
