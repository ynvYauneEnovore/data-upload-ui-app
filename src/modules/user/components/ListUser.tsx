import React, { useState, useEffect } from "react";
import { getUsers, deleteUser } from "../services/user.service";
import { User } from "../models/user.interface";
import AddUserModal from "./CreateUser";
import ViewUserModal from "./ShowUser";
import EditUserModal from "./EditUser";
import { toast } from "react-hot-toast";
import Loader from "../../../components/Loader";

export default function ListoUSer() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [totalUsers, setTotalUsers] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [newUser, setNewUser] = useState<Partial<User>>({
    frist_name: "",
    last_name: "",
    email: "",
    role: "user",
    cellphone: "",
    address: "",
  });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data, total } = await getUsers();
        setUsers(data);
        setTotalUsers(total);
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Error al cargar usuarios:", error);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      `${user.frist_name} ${user.last_name}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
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

  const openViewModal = (user: User) => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleDeleteUser = async (userId: string) => {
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
                await deleteUser(userId);
                setUsers(users.filter((user) => user.id !== userId));
                setTotalUsers(totalUsers - 1);
                toast.success("Eliminado correctamente");
              } catch (error) {
                toast.error("Error al eliminar el usuario");
                console.error("Error al eliminar usuario:", error);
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

  if (loading) {
    return <Loader />;
  }

  const handleUserUpdated = (updatedUser: User) => {
    setUsers(users.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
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
              Panel de Usuarios
            </h1>
            <div className="flex items-center flex-wrap gap-1.5 font-medium">
              <span className="text-md text-gray-600">Total miembros:</span>
              <span className="text-md gray-800 font-semibold me-2">
                {totalUsers}
              </span>
              <span className="text-md text-gray-600">Mostrando:</span>
              <span className="text-md gray-800 font-semibold">
                {paginatedUsers.length} de {filteredUsers.length}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <button className="btn btn-sm btn-light">Importar CSV</button>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => setIsCreateModalOpen(true)}
            >
              Agregar Miembro
            </button>
          </div>
        </div>
      </div>

      <div className="card card-grid min-w-full">
        <div className="card-header flex-wrap gap-2">
          <h3 className="card-title font-medium text-sm">
            Mostrando {paginatedUsers.length} de {filteredUsers.length} usuarios
          </h3>
          <div className="flex flex-wrap gap-2 lg:gap-5">
            <div className="flex">
              <label className="input input-sm">
                <i className="ki-filled ki-magnifier"></i>
                <input
                  placeholder="Buscar usuarios"
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <select className="select select-sm w-28">
                <option value="all">Roles</option>
                <option value="admin">Administrador</option>
                <option value="user">Usuario</option>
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
                Filtros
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
                        Usuario
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>

                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Rol
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Teléfono
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="min-w-[150px]">
                    <span className="sort">
                      <span className="sort-label text-gray-700 font-normal">
                        Registro
                      </span>
                      <span className="sort-icon"></span>
                    </span>
                  </th>
                  <th className="w-[10px]"></th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.length > 0 ? (
                  paginatedUsers.map((user, index) => (
                    <tr key={user.id}>
                      <td className="text-center">{index + 1}</td>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="rounded-full size-7 shrink-0 bg-gray-200 flex items-center justify-center">
                            <span className="text-xs font-medium text-gray-600">
                              {user.frist_name?.charAt(0)}
                              {user.last_name?.charAt(0)}
                            </span>
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {user.frist_name} {user.last_name}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {user.email}
                        </span>
                      </td>
                      <td className="text-gray-800 font-normal">
                        <span
                          className={`badge ${
                            user.role === "admin"
                              ? "badge-danger"
                              : "badge-light"
                          }`}
                        >
                          {user.role === "admin" ? "Administrador" : "Usuario"}
                        </span>
                      </td>
                      <td className="text-gray-800 font-normal">
                        {user.cellphone || "-"}
                      </td>
                      <td className="text-gray-800 font-normal">
                        {new Date(user.created_at).toLocaleDateString()}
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
                                  onClick={() => openViewModal(user)}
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
                                  onClick={() => openEditModal(user)}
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
                                  onClick={() => handleDeleteUser(user.id)}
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
                      No se encontraron usuarios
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
                {Math.min(currentPage * itemsPerPage, filteredUsers.length)} de{" "}
                {filteredUsers.length}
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
        <AddUserModal
          onClose={() => setIsCreateModalOpen(false)}
          onUserAdded={() => {
            const fetchUsers = async () => {
              const { data, total } = await getUsers();
              setUsers(data);
              setTotalUsers(total);
            };
            fetchUsers();
          }}
        />
      )}

      {isViewModalOpen && selectedUser && (
        <ViewUserModal
          user={selectedUser}
          onClose={() => setIsViewModalOpen(false)}
        />
      )}

      {isEditModalOpen && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => setIsEditModalOpen(false)}
          onUserUpdated={handleUserUpdated}
        />
      )}
    </main>
  );
}
