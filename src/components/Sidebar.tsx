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
    <div
      className="sidebar dark:bg-coal-600 bg-[#D94F38] border-r border-r-gray-200 dark:border-r-coal-100 fixed top-0 bottom-0 z-20 hidden lg:flex flex-col items-stretch shrink-0"
      data-drawer="true"
      data-drawer-class="drawer drawer-start top-0 bottom-0"
      data-drawer-enable="true|lg:false"
      id="sidebar"
    >
      <SidebarHeader />

      <div
        className="sidebar-content flex grow shrink-0 py-5 pr-2"
        id="sidebar_content"
      >
        <div
          className="scrollable-y-hover grow shrink-0 flex pl-2 lg:pl-5 pr-1 lg:pr-3"
          data-scrollable="true"
          data-scrollable-dependencies="#sidebar_header"
          data-scrollable-height="auto"
          data-scrollable-offset="0px"
          data-scrollable-wrappers="#sidebar_content"
          id="sidebar_scrollable"
        >
          <div
            className="menu flex flex-col grow gap-0.5"
            data-menu="true"
            data-menu-accordion-expand-all="false"
            id="sidebar_menu"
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
  );
}

export default Sidebar;
