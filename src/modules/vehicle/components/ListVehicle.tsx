import React, { useState, useEffect } from "react";
import {
  getVehicles,
  createVehicle,
  deleteVehicle,
} from "../services/vehicle.service";
import { Vehicle } from "../models/vehicle.interface";
import AddVehicleModal from "./CreateVehicle";
import ViewVehicleModal from "./ShowVehicle";
import EditVehicleModal from "./EditVechicle";
import { toast } from "react-hot-toast";

export default function ListoVehicle() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalVehicles, setTotalVehicles] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newVehicle, setNewVehicle] = useState<Partial<Vehicle>>({
    plate: "",
    brand: "",
    model: "",
    color: "",
    capacity: 0,
    state: "available",
    photo: "",
  });

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const { data, total } = await getVehicles(
          currentPage,
          itemsPerPage,
          searchTerm
        );
        setVehicles(data);
        setTotalVehicles(total);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al cargar vehículos:", error);
      }
    };

    fetchVehicles();
  }, [currentPage, itemsPerPage, searchTerm]);

  const filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const paginatedVehicles = filteredVehicles.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (value: number) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const openViewModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsViewModalOpen(true);
  };

  const openEditModal = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsEditModalOpen(true);
  };

  if (loading) {
    return <div className="text-center text-lg">Cargando...</div>;
  }

  const getRowGradientStyle = (hexColor: string | undefined) => {
    if (!hexColor) {
      return {
        background:
          "linear-gradient(90deg, #f0f0f033 0%, #f0f0f011 50%, #f0f0f033 100%)",
        borderLeft: "4px solid #f0f0f0",
      };
    }

    const color = hexColor.startsWith("#") ? hexColor : `#${hexColor}`;

    return {
      background: `linear-gradient(90deg, ${color}33 0%, ${color}11 50%, ${color}33 100%)`,
      borderLeft: `4px solid ${color}`,
    };
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const statusStyles = {
      Activo: "bg-green-100 text-green-800 border-green-300",
      Mantenimiento: "bg-yellow-100 text-yellow-800 border-yellow-300",
      Inactivo: "bg-red-100 text-red-800 border-red-300",
    };

    const statusText = {
      Activo: "Activo",
      Mantenimiento: "Mantenimiento",
      Inactivo: "Inactivo",
    };

    const styleClass =
      statusStyles[status as keyof typeof statusStyles] || statusStyles.Activo;
    const text =
      statusText[status as keyof typeof statusText] || statusText.Activo;

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styleClass}`}
      >
        <span className="relative flex h-2 w-2 mr-1.5">
          <span
            className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${styleClass.replace(
              "bg-",
              "bg-opacity-75 bg-"
            )}`}
          ></span>
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${styleClass.replace(
              "bg-",
              "bg-"
            )}`}
          ></span>
        </span>
        {text}
      </span>
    );
  };

  const handleDeleteVehicle = async (vehicleId: string) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>¿Está seguro de eliminar?</p>
        <div className="flex justify-end gap-2">
          <button
            className="btn btn-sm btn-light"
            onClick={() => toast.dismiss(t.id)}
          >
            No
          </button>
          <button
            className="btn btn-sm btn-danger"
            onClick={async () => {
              try {
                await deleteVehicle(vehicleId);
                setVehicles(vehicles.filter((v) => v.id !== vehicleId));
                setTotalVehicles(totalVehicles - 1);
                toast.success("Vehículo eliminado correctamente");
              } catch (error) {
                toast.error("Error al eliminar el vehículo");
                console.error("Error al eliminar vehículo:", error);
              }
              toast.dismiss(t.id);
            }}
          >
            Si
          </button>
        </div>
      </div>
    ));
  };

  return (
    <main className="grow content pt-5" id="content" role="content">
      <div className="container-fixed">
        <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
          <div className="flex flex-col justify-center gap-2">
            <h1 className="text-xl font-medium leading-none text-gray-900">
              Panel de Vehículos
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total vehículos:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalVehicles}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedVehicles.length} de {filteredVehicles.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="btn btn-sm btn-light">Importar CSV</button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Agregar Vehículo
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedVehicles.length} de {filteredVehicles.length}{" "}
            vehículos
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <div className="flex">
              <label className="input input-sm">
                <i className="ki-filled ki-magnifier"></i>
                <input
                  placeholder="Buscar vehículos"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <select
                className="select select-sm w-28"
                value={itemsPerPage}
                onChange={(e) =>
                  handleItemsPerPageChange(Number(e.target.value))
                }
              >
                <option value="5">5 por página</option>
                <option value="10">10 por página</option>
                <option value="20">20 por página</option>
                <option value="50">50 por página</option>
              </select>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="scrollable-x-auto">
            <table className="table table-auto table-border">
              <thead>
                <tr>
                  <th className="w-[60px] text-center">#</th>
                  <th className="min-w-[150px]">Placa</th>
                  <th className="min-w-[200px]">Marca</th>
                  <th className="min-w-[200px]">Modelo</th>
                  <th className="min-w-[150px]">Capacidad</th>
                  <th className="min-w-[150px]">Estado</th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedVehicles.length > 0 ? (
                  paginatedVehicles.map((vehicle, index) => (
                    <tr
                      key={vehicle.id}
                      style={getRowGradientStyle(vehicle.color)}
                    >
                      <td className="text-center">{index + 1}</td>
                      <td>{vehicle.plate}</td>
                      <td>{vehicle.brand}</td>
                      <td>{vehicle.model}</td>
                      <td>{vehicle.capacity}</td>
                      <td>
                        <StatusBadge status={vehicle.state} />
                      </td>
                      <td>
                        <div className="menu" data-menu="true">
                          <div
                            className="menu-item"
                            data-menu-item-offset="0, 10px"
                            data-menu-item-placement="bottom-end"
                            data-menu-item-toggle="dropdown"
                            data-menu-item-trigger="click|lg:click"
                          >
                            <button className="menu-toggle btn btn-sm btn-icon btn-light btn-clear">
                              <i className="ki-filled ki-dots-vertical"></i>
                            </button>
                            <div
                              className="menu-dropdown menu-default w-full max-w-[175px]"
                              data-menu-dismiss="true"
                            >
                              <div className="menu-item">
                                <button
                                  className="menu-link"
                                  onClick={() => openViewModal(vehicle)}
                                >
                                  <span className="menu-icon">
                                    <i className="ki-filled ki-search-list"></i>
                                  </span>
                                  <span className="menu-title">Ver</span>
                                </button>
                              </div>
                              <div className="menu-item">
                                <button
                                  className="menu-link"
                                  onClick={() => openEditModal(vehicle)}
                                >
                                  <span className="menu-icon">
                                    <i className="ki-filled ki-pencil"></i>
                                  </span>
                                  <span className="menu-title">Editar</span>
                                </button>
                              </div>
                              <div className="menu-separator"></div>
                              <div className="menu-item">
                                <button
                                  className="menu-link text-red-600"
                                  onClick={() =>
                                    handleDeleteVehicle(vehicle.id)
                                  }
                                >
                                  <span className="menu-icon">
                                    <i className="ki-filled ki-trash"></i>
                                  </span>
                                  <span className="menu-title">Eliminar</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-4 text-center">
                      No se encontraron vehículos
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="card-footer justify-center md:justify-between flex-col md:flex-row gap-5 text-gray-600 text-2sm font-medium">
            <div className="flex items-center gap-2 order-2 md:order-1">
              Mostrar
              <select
                className="select select-sm w-16"
                value={itemsPerPage}
                onChange={(e) =>
                  handleItemsPerPageChange(Number(e.target.value))
                }
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
              por página
            </div>
            <div className="flex items-center gap-4 order-1 md:order-2">
              <span>
                {(currentPage - 1) * itemsPerPage + 1}-
                {Math.min(currentPage * itemsPerPage, filteredVehicles.length)}{" "}
                de {filteredVehicles.length}
              </span>
              <div className="pagination">
                <button
                  className="btn btn-sm btn-icon btn-light"
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  <i className="ki-filled ki-arrow-left"></i>
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      className={`btn btn-sm btn-icon ${
                        currentPage === page ? "btn-danger" : "btn-light"
                      }`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  className="btn btn-sm btn-icon btn-light"
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  <i className="ki-filled ki-arrow-right"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isCreateModalOpen && (
        <AddVehicleModal
          onClose={() => setIsCreateModalOpen(false)}
          onVehicleAdded={() => {
            const fetchVehicles = async () => {
              const { data, total } = await getVehicles(
                currentPage,
                itemsPerPage,
                searchTerm
              );
              setVehicles(data);
              setTotalVehicles(total);
            };
            fetchVehicles();
          }}
        />
      )}

      {isViewModalOpen && selectedVehicle && (
        <ViewVehicleModal
          vehicle={selectedVehicle}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}

      {isEditModalOpen && selectedVehicle && (
        <EditVehicleModal
          vehicle={selectedVehicle}
          onClose={() => setIsEditModalOpen(false)}
          onVehicleUpdated={(updatedVehicle) => {
            setVehicles(
              vehicles.map((v) =>
                v.id === updatedVehicle.id ? updatedVehicle : v
              )
            );
          }}
        />
      )}
    </main>
  );
}
