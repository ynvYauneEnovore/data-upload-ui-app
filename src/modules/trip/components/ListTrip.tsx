import React, { useState, useEffect } from "react";
import {
  getTrips,
  createTrip,
  updateTrip,
  deleteTrip,
  changeTripStatus,
} from "../services/trip.service";
import { Trip } from "../models/trip.interface";

import { toast } from "react-hot-toast";
import Loader from "../../../components/Loader";

export default function ListTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalTrips, setTotalTrips] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const filters = statusFilter !== "all" ? { status: statusFilter } : {};
        const { data, total } = await getTrips(
          currentPage,
          itemsPerPage,
          searchTerm,
          filters
        );
        setTrips(data);
        setTotalTrips(total);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al cargar viajes:", error);
      }
    };

    fetchTrips();
  }, [currentPage, itemsPerPage, searchTerm, statusFilter]);

  const filteredTrips = trips.filter(
    (trip) =>
      `${trip.origin} → ${trip.destination}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      trip.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.driver_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trip.vehicle_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(totalTrips / itemsPerPage);
  const paginatedTrips = filteredTrips.slice(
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

  const openViewModal = (trip: Trip) => {
    setSelectedTrip(trip);
    setIsViewModalOpen(true);
  };

  const openEditModal = (trip: Trip) => {
    setSelectedTrip(trip);
    setIsEditModalOpen(true);
  };

  const handleDeleteTrip = async (tripId: string) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>¿Está seguro de eliminar este viaje?</p>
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
                await deleteTrip(tripId);
                setTrips(trips.filter((trip) => trip.id !== tripId));
                setTotalTrips(totalTrips - 1);
                toast.success("Viaje eliminado correctamente");
              } catch (error) {
                toast.error("Error al eliminar el viaje");
                console.error("Error al eliminar viaje:", error);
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

  const handleStatusChange = async (tripId: string, newStatus: string) => {
    try {
      const updatedTrip = await changeTripStatus(tripId, newStatus);
      setTrips(trips.map((t) => (t.id === tripId ? updatedTrip : t)));
      toast.success("Estado del viaje actualizado");
    } catch (error) {
      toast.error("Error al cambiar estado del viaje");
      console.error("Error al cambiar estado:", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  const handleTripUpdated = (updatedTrip: Trip) => {
    setTrips(trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  return (
    <main
      className="grow content pt-5 scrollable-x-auto"
      id="content"
      role="content"
    >
      <div className="container-fixed" id="content_container"></div>
      <div className="container-fixed">
        <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
          <div className="flex flex-col justify-center gap-2">
            <h1 className="text-xl font-medium leading-none text-gray-900">
              Panel de Viajes
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total viajes:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalTrips}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedTrips.length} de {filteredTrips.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="btn btn-sm btn-light">Exportar</button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Nuevo Viaje
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedTrips.length} de {filteredTrips.length} viajes
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <div className="flex">
              <label className="input input-sm">
                <i className="ki-filled ki-magnifier"></i>
                <input
                  placeholder="Buscar viajes"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <select
                className="select select-sm w-28"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Todos</option>
                <option value="scheduled">Programado</option>
                <option value="in_progress">En curso</option>
                <option value="completed">Completado</option>
                <option value="cancelled">Cancelado</option>
              </select>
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
              <button className="btn btn-sm btn-outline btn-danger">
                <i className="ki-filled ki-setting-4"></i>
                Más filtros
              </button>
            </div>
          </div>
        </div>
        <div className="card-body">
          <div className="scrollable-x-auto">
            <table
              className="table table-auto table-border"
              data-datatable-table="true"
            >
              <thead>
                <tr>
                  <th className="w-[60px] text-center">#</th>
                  <th className="min-w-[200px]">
                    <span className="sort asc">
                      <span className="sort-label text-gray-700 font-normal">
                        Ruta
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Fecha/Hora
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Conductor
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Vehículo
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[120px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Estado
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedTrips.length > 0 ? (
                  paginatedTrips.map((trip, index) => (
                    <tr key={trip.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-900">
                            {trip.origin}
                          </span>
                          <span className="text-xs text-gray-500">→</span>
                          <span className="text-sm font-medium text-gray-900">
                            {trip.destination}
                          </span>
                        </div>
                      </td>
                      <td className="text-gray-800 font-normal">
                        {/* <div className="flex flex-col">
                          <span>Salida: {formatDate(trip.departure_time)}</span>
                          {trip.arrival_time && (
                            <span>
                              Llegada: {formatDate(trip.arrival_time)}
                            </span>
                          )}
                        </div> */}
                        12-12-12
                      </td>
                      <td className="text-gray-800 font-normal">
                        {trip.driver_id}
                      </td>
                      <td className="text-gray-800 font-normal">
                        {trip.vehicle_id}
                      </td>
                      <td className="text-gray-800 font-normal">
                        <select
                          className={`select select-xs ${
                            trip.status === "scheduled"
                              ? "bg-blue-100 text-blue-800"
                              : trip.status === "in_progress"
                              ? "bg-yellow-100 text-yellow-800"
                              : trip.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                          value={trip.status}
                          onChange={(e) =>
                            handleStatusChange(trip.id, e.target.value)
                          }
                        >
                          <option value="scheduled">Programado</option>
                          <option value="in_progress">En curso</option>
                          <option value="completed">Completado</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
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
                                  onClick={() => openViewModal(trip)}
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
                                  onClick={() => openEditModal(trip)}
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
                                  onClick={() => handleDeleteTrip(trip.id)}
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
                      No se encontraron viajes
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
                {Math.min(currentPage * itemsPerPage, filteredTrips.length)} de{" "}
                {filteredTrips.length}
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

      {/* {isCreateModalOpen && (
        <AddTripModal
          onClose={() => setIsCreateModalOpen(false)}
          onTripAdded={() => {
            const fetchTrips = async () => {
              const { data, total } = await getTrips();
              setTrips(data);
              setTotalTrips(total);
            };
            fetchTrips();
          }}
        />
      )}

      {isViewModalOpen && selectedTrip && (
        <ViewTripModal
          trip={selectedTrip}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}

      {isEditModalOpen && selectedTrip && (
        <EditTripModal
          trip={selectedTrip}
          onClose={() => setIsEditModalOpen(false)}
          onTripUpdated={handleTripUpdated}
        />
      )} */}
    </main>
  );
}
