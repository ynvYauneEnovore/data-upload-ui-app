import React, { useState, useEffect } from "react";
import { getCustomers, deleteCustomer } from "../services/customer.service";
import { ICustomer } from "../models/customer.interface";
import AddCustomerModal from "./CreateCustomer";
import EditCustomerModal from "./EditCustomer";
import ViewCustomerModal from "./ShowCustomer";
import { toast } from "react-hot-toast";
import Loader from "../../../components/Loader";

export default function ListCustomer() {
  const [customers, setCustomers] = useState<ICustomer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalCustomers, setTotalCustomers] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCustomer, setSelectedCustomer] = useState<ICustomer | null>(
    null
  );
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const { data, total } = await getCustomers(
          currentPage,
          itemsPerPage,
          searchTerm
        );
        setCustomers(data);
        setTotalCustomers(total);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al cargar clientes:", error);
      }
    };

    fetchCustomers();
  }, [currentPage, itemsPerPage, searchTerm]);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.cellphone?.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage);
  const paginatedCustomers = filteredCustomers.slice(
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

  const openViewModal = (customer: ICustomer) => {
    setSelectedCustomer(customer);
    setIsViewModalOpen(true);
  };

  const openEditModal = (customer: ICustomer) => {
    setSelectedCustomer(customer);
    setIsEditModalOpen(true);
  };

  const handleDeleteCustomer = async (customerId: string) => {
    toast((t) => (
      <div className="flex flex-col gap-2">
        <p>¿Está seguro de eliminar este cliente?</p>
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
                await deleteCustomer(customerId);
                setCustomers(customers.filter((c) => c.id !== customerId));
                setTotalCustomers(totalCustomers - 1);
                toast.success("Cliente eliminado correctamente");
              } catch (error) {
                toast.error("Error al eliminar el cliente");
                console.error("Error al eliminar cliente:", error);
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

  if (loading) {
    return <Loader />;
  }

  return (
    <main className="grow content pt-5" id="content" role="content">
      <div className="container-fixed">
        <div className="flex flex-wrap items-center lg:items-end justify-between gap-5 pb-7.5">
          <div className="flex flex-col justify-center gap-2">
            <h1 className="text-xl font-medium leading-none text-gray-900">
              Panel de Clientes
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total clientes:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalCustomers}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedCustomers.length} de {filteredCustomers.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="btn btn-sm btn-light">Importar CSV</button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Agregar Cliente
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedCustomers.length} de {filteredCustomers.length}{" "}
            clientes
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <div className="flex">
              <label className="input input-sm">
                <i className="ki-filled ki-magnifier"></i>
                <input
                  placeholder="Buscar clientes"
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
                  <th className="min-w-[200px]">Nombre</th>
                  <th className="min-w-[150px]">Teléfono</th>
                  <th className="min-w-[200px]">Email</th>
                  <th className="min-w-[150px]">Rating ID</th>
                  <th className="min-w-[150px]">Registro</th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedCustomers.length > 0 ? (
                  paginatedCustomers.map((customer, index) => (
                    <tr key={customer.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>{customer.name || "-"}</td>
                      <td>{customer.cellphone || "-"}</td>
                      <td>{customer.email || "-"}</td>
                      <td>{customer.rating_id || "-"}</td>
                      <td>
                        {customer.created_at
                          ? new Date(customer.created_at).toLocaleDateString()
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
                                  onClick={() => openViewModal(customer)}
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
                                  onClick={() => openEditModal(customer)}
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
                                    customer.id &&
                                    handleDeleteCustomer(customer.id)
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
                      No se encontraron clientes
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
                {Math.min(currentPage * itemsPerPage, filteredCustomers.length)}{" "}
                de {filteredCustomers.length}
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
        <AddCustomerModal
          onClose={() => setIsCreateModalOpen(false)}
          onCustomerAdded={() => {
            const fetchCustomers = async () => {
              const { data, total } = await getCustomers(
                currentPage,
                itemsPerPage,
                searchTerm
              );
              setCustomers(data);
              setTotalCustomers(total);
            };
            fetchCustomers();
          }}
        />
      )}

      {isEditModalOpen && selectedCustomer && (
        <EditCustomerModal
          customer={selectedCustomer}
          onClose={() => setIsEditModalOpen(false)}
          onCustomerUpdated={() => {
            const fetchCustomers = async () => {
              const { data, total } = await getCustomers(
                currentPage,
                itemsPerPage,
                searchTerm
              );
              setCustomers(data);
              setTotalCustomers(total);
            };
            fetchCustomers();
          }}
        />
      )}

      {isViewModalOpen && selectedCustomer && (
        <ViewCustomerModal
          customer={selectedCustomer}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}
    </main>
  );
}
