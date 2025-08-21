import React, { useState, useEffect } from "react";
import { getDrivers, deleteDriver } from "../services/driver.service";
import { IDriver } from "../models/driver.interface";
import AddDriverModal from "./CreateDriver";
import EditDriverModal from "./EditDriver";
import ViewDriverModal from "./ShowDriver";
import { toast } from "react-hot-toast";
import Loader from "../../../components/Loader";
import { DriverState } from "../models/state.enum";

export default function ListDriver() {
  const [drivers, setDrivers] = useState<IDriver[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalDrivers, setTotalDrivers] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedDriver, setSelectedDriver] = useState<IDriver | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const { data, total } = await getDrivers(
          currentPage,
          itemsPerPage,
          searchTerm
        );
        setDrivers(data);
        setTotalDrivers(total);
      } catch (error) {
        console.error("Error al cargar drivers:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDrivers();
  }, [currentPage, itemsPerPage, searchTerm]);

  const filteredDrivers = drivers.filter((driver) => {
    const fullName = `${driver.first_name} ${driver.last_name}`.toLowerCase();
    return (
      fullName.includes(searchTerm.toLowerCase()) ||
      driver.ci.includes(searchTerm) ||
      driver.cellphone.includes(searchTerm)
    );
  });

  const totalPages = Math.ceil(filteredDrivers.length / itemsPerPage);
  const paginatedDrivers = filteredDrivers.slice(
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

  const openViewModal = (driver: IDriver) => {
    setSelectedDriver(driver);
    setIsViewModalOpen(true);
  };

  const openEditModal = (driver: IDriver) => {
    setSelectedDriver(driver);
    setIsEditModalOpen(true);
  };

  const handleDeleteDriver = async (driverId: string) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>¿Está seguro de eliminar este driver?</p>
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
                await deleteDriver(driverId);
                setDrivers(drivers.filter((d) => d.id !== driverId));
                setTotalDrivers(totalDrivers - 1);
                toast.success("Driver eliminado correctamente");
              } catch (error) {
                toast.error("Error al eliminar el driver");
                console.error("Error al eliminar driver:", error);
              }
              toast.dismiss(t.id);
            }}
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    ));
  };

  if (loading) return <Loader />;

  return (
    <main className="grow content pt-5" id="content" role="content">
      <div className="container-fixed">
        <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
          <div className="flex flex-col justify-center gap-2">
            <h1 className="text-xl font-medium leading-none text-gray-900">
              Panel de Drivers
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total drivers:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalDrivers}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedDrivers.length} de {filteredDrivers.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Agregar Driver
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedDrivers.length} de {filteredDrivers.length}{" "}
            drivers
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <label className="input input-sm">
              <i className="ki-filled ki-magnifier"></i>
              <input
                placeholder="Buscar drivers"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </label>
            <select
              className="select select-sm w-28"
              value={itemsPerPage}
              onChange={(e) => handleItemsPerPageChange(+e.target.value)}
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>
        </div>
        <div className="card-body">
          <div className="scrollable-x-auto">
            <table className="table table-auto table-border">
              <thead>
                <tr>
                  <th className="w-[60px] text-center">#</th>
                  <th className="min-w-[200px]">Nombre</th>
                  <th className="min-w-[100px]">CI</th>
                  <th className="min-w-[150px]">Teléfono</th>
                  <th className="min-w-[200px]">Dirección</th>
                  <th className="min-w-[100px]">Estado</th>
                  <th className="min-w-[150px]">Registro</th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedDrivers.length > 0 ? (
                  paginatedDrivers.map((driver, idx) => (
                    <tr key={driver.id}>
                      <td className="text-center">{idx + 1}</td>
                      <td>{`${driver.first_name} ${driver.last_name}`}</td>
                      <td>{driver.ci}</td>
                      <td>{driver.cellphone}</td>
                      <td>{driver.address}</td>
                      <td>{DriverState[driver.state]}</td>
                      <td>
                        {driver.created_at
                          ? new Date(driver.created_at).toLocaleDateString()
                          : "-"}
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
                                  onClick={() => openViewModal(driver)}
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
                                  onClick={() => openEditModal(driver)}
                                >
                                  <span className="menu-icon">
                                    <i className="ki-filled ki-pencil"></i>
                                  </span>
                                  <span className="menu-title">Editar</span>
                                </button>
                              </div>
                              <div className="menu-separator" />
                              <div className="menu-item">
                                <button
                                  className="menu-link text-red-600"
                                  onClick={() =>
                                    driver.id && handleDeleteDriver(driver.id)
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
                    <td colSpan={9} className="px-6 py-4 text-center">
                      No se encontraron drivers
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
                onChange={(e) => handleItemsPerPageChange(+e.target.value)}
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
              por página
            </div>
            <div className="flex items-center gap-4 order-1 md:order-2">
              <span>
                {(currentPage - 1) * itemsPerPage + 1}-
                {Math.min(currentPage * itemsPerPage, filteredDrivers.length)}{" "}
                de {filteredDrivers.length}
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
        <AddDriverModal
          onClose={() => setIsCreateModalOpen(false)}
          onDriverAdded={() => {
            getDrivers(currentPage, itemsPerPage, searchTerm).then(
              ({ data, total }) => {
                setDrivers(data);
                setTotalDrivers(total);
              }
            );
          }}
        />
      )}

      {isEditModalOpen && selectedDriver && (
        <EditDriverModal
          driver={selectedDriver}
          onClose={() => setIsEditModalOpen(false)}
          onDriverUpdated={() => {
            getDrivers(currentPage, itemsPerPage, searchTerm).then(
              ({ data, total }) => {
                setDrivers(data);
                setTotalDrivers(total);
              }
            );
          }}
        />
      )}

      {isViewModalOpen && selectedDriver && (
        <ViewDriverModal
          driver={selectedDriver}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}
    </main>
  );
}
