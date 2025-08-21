import React from "react";
import { User } from "../models/user.interface";

interface ModalViewUserProps {
  user: User;
  onClose: () => void;
}

const ViewUserModal: React.FC<ModalViewUserProps> = ({ user, onClose }) => {
  const getCountryCode = (phone: string | undefined) => {
    if (!phone) return { code: "", number: "" };
    const match = phone.match(/^(\+\d+)(\d+)/);
    return match
      ? { code: match[1], number: match[2] }
      : { code: "", number: phone };
  };

  const { code: countryCode, number: phoneNumber } = getCountryCode(
    user.cellphone
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-lg"
        aria-hidden="true"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <h2 className="text-2xl font-semibold text-gray-800">
            Detalles del Usuario
          </h2>
          <button
            className="text-gray-600 hover:text-red-500 transition-colors"
            onClick={onClose}
          >
            <i className="ki-outline ki-cross"></i>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="rounded-full size-16 shrink-0 bg-gray-200 flex items-center justify-center">
                <span className="text-xl font-medium text-gray-600">
                  {user.frist_name?.charAt(0)}
                  {user.last_name?.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {user.frist_name} {user.last_name}
                </h3>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Nombre
                </label>
                <div className="input w-full bg-gray-50">{user.frist_name}</div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Apellido
                </label>
                <div className="input w-full bg-gray-50">{user.last_name}</div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Rol
                </label>
                <div className="input w-full bg-gray-50">
                  <span
                    className={`badge ${
                      user.role === "admin" ? "badge-danger" : "badge-light"
                    }`}
                  >
                    {user.role === "admin" ? "Administrador" : "Usuario"}
                  </span>
                </div>
              </div>

              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Correo Electrónico
                </label>
                <div className="input w-full bg-gray-50">{user.email}</div>
              </div>

              {user.cellphone && (
                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-500">
                    Teléfono/Celular
                  </label>
                  <div className="flex gap-2">
                    <div className="input w-1/4 min-w-[120px] bg-gray-50">
                      {countryCode}
                    </div>
                    <div className="input flex-1 bg-gray-50">{phoneNumber}</div>
                  </div>
                </div>
              )}

              {user.address && (
                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-500">
                    Dirección
                  </label>
                  <div className="input w-full bg-gray-50">{user.address}</div>
                </div>
              )}

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Fecha de Creación
                </label>
                <div className="input w-full bg-gray-50">
                  {new Date(user.created_at).toLocaleDateString()}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Última Actualización
                </label>
                <div className="input w-full bg-gray-50">{user.update_at}</div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-300 mt-6">
            <button
              type="button"
              className="px-6 py-3 text-gray-600 hover:text-gray-800 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-medium"
              onClick={onClose}
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewUserModal;
