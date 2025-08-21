export interface MenuItem {
  title: string;
  to: string;
  end?: boolean;
}

export interface MenuSectionData {
  title: string;
  icon: string;
  stateKey?: string;
  items: MenuItem[];
}

export interface StandaloneMenuItem {
  title: string;
  icon: string;
  to: string;
  end?: boolean;
}

export interface SectionData {
  heading: string;
  menus?: MenuSectionData[];
  standaloneItems?: StandaloneMenuItem[];
}

export interface MenuDataType {
  sections: SectionData[];
}
