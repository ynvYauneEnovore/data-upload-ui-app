import React, { useState, useEffect } from "react";
import { getRates, deleteRate } from "../services/rate.service";
import { Rate } from "../models/rate.interface";
import AddRateModal from "./CreateRate";
import EditRateModal from "./EditRate";
import ViewRateModal from "./ShowRate";
import { toast } from "react-hot-toast";
import Loader from "../../../components/Loader";

export default function ListRate() {
  const [rates, setRates] = useState<Rate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalRates, setTotalRates] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedRate, setSelectedRate] = useState<Rate | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newRate, setNewRate] = useState<Partial<Rate>>({
    service_type: "",
    base_rate: 0,
    cost_per_km: 0,
    validity_from: new Date(),
    validity_until: new Date(),
  });

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const { data, total } = await getRates(
          currentPage,
          itemsPerPage,
          searchTerm
        );
        setRates(data);
        setTotalRates(total);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al cargar tarifas:", error);
      }
    };

    fetchRates();
  }, [currentPage, itemsPerPage, searchTerm]);

  const filteredRates = rates.filter(
    (rate) =>
      rate.service_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      rate.base_rate.toString().includes(searchTerm) ||
      rate.cost_per_km.toString().includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredRates.length / itemsPerPage);
  const paginatedRates = filteredRates.slice(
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

  const openViewModal = (rate: Rate) => {
    setSelectedRate(rate);
    setIsViewModalOpen(true);
  };

  const openEditModal = (rate: Rate) => {
    setSelectedRate(rate);
    setIsEditModalOpen(true);
  };

  if (loading) {
    return <Loader />;
  }

  const handleDeleteRate = async (rateId: string) => {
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
                await deleteRate(rateId);
                setRates(rates.filter((rate) => rate.id !== rateId));
                setTotalRates(totalRates - 1);
                toast.success("Tarifa eliminada correctamente");
              } catch (error) {
                toast.error("Error al eliminar la tarifa");
                console.error("Error al eliminar tarifa:", error);
              }
              toast.dismiss(t.id);
            }}
          >
            Sí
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
              Panel de Tarifas
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total tarifas:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalRates}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedRates.length} de {filteredRates.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="btn btn-sm btn-light">Importar CSV</button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Agregar Tarifa
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedRates.length} de {filteredRates.length} tarifas
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <div className="flex">
              <label className="input input-sm">
                <i className="ki-filled ki-magnifier"></i>
                <input
                  placeholder="Buscar tarifas"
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
                  <th className="min-w-[150px]">Tipo de Servicio</th>
                  <th className="min-w-[150px]">Tarifa Base</th>
                  <th className="min-w-[150px]">Costo por km</th>
                  <th className="min-w-[150px]">Válida desde</th>
                  <th className="min-w-[150px]">Válida hasta</th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedRates.length > 0 ? (
                  paginatedRates.map((rate, index) => (
                    <tr key={rate.service_type}>
                      <td className="text-center">{index + 1}</td>
                      <td>{rate.service_type}</td>
                      <td>{rate.base_rate}</td>
                      <td>{rate.cost_per_km}</td>
                      <td>
                        {new Date(rate.validity_from).toLocaleDateString()}
                      </td>
                      <td>
                        {new Date(rate.validity_until).toLocaleDateString()}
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
                                  onClick={() => openViewModal(rate)}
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
                                  onClick={() => openEditModal(rate)}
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
                                  onClick={() => handleDeleteRate(rate.id)}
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
                      No se encontraron tarifas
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
                {Math.min(currentPage * itemsPerPage, filteredRates.length)} de{" "}
                {filteredRates.length}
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
        <AddRateModal
          onClose={() => setIsCreateModalOpen(false)}
          onRateAdded={() => {
            const fetchRates = async () => {
              const { data, total } = await getRates(
                currentPage,
                itemsPerPage,
                searchTerm
              );
              setRates(data);
              setTotalRates(total);
            };
            fetchRates();
          }}
        />
      )}
      {isEditModalOpen && selectedRate && (
        <EditRateModal
          rate={selectedRate}
          onClose={() => setIsEditModalOpen(false)}
          onRateUpdated={() => {
            const fetchRates = async () => {
              const { data, total } = await getRates(
                currentPage,
                itemsPerPage,
                searchTerm
              );
              setRates(data);
              setTotalRates(total);
            };
            fetchRates();
          }}
        />
      )}
      {isViewModalOpen && selectedRate && (
        <ViewRateModal
          rate={selectedRate}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}
    </main>
  );
}
