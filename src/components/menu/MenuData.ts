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
          title: "Drivers",
          icon: "ki-user-tick",
          to: "/drivers",
        },
        {
          title: "Clientes",
          icon: "ki-people",
          to: "/customers",
        },
        {
          title: "Vehículos",
          icon: "ki-car",
          to: "/vehicles",
        },
        {
          title: "Tarifas",
          icon: "ki-tag",
          to: "/rates",
        },
        {
          title: "Viajes",
          icon: "ki-route",
          to: "/trips",
        },
        {
          title: "Pagos",
          icon: "ki-two-credit-cart",
          to: "/payments",
        },
      ],
    },
  ],
};
