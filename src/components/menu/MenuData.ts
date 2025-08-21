import { MenuDataType } from "./models/MenuDataType";

export const menuData: MenuDataType = {
  sections: [
    {
      heading: "Adminitración",
      standaloneItems: [
        {
          title: "Usuarios",
          icon: "ki-users",
          to: "/users",
        },
        {
          title: "Archivos",
          icon: "ki-file",
          to: "/files",
        },
      ],
    },
  ],
};
