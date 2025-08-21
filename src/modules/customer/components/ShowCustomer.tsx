import React from "react";
import { ICustomer } from "../models/customer.interface";

interface ViewCustomerModalProps {
  customer: ICustomer;
  onClose: () => void;
}

const ViewCustomerModal: React.FC<ViewCustomerModalProps> = ({
  customer,
  onClose,
}) => {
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
            Detalles del Cliente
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
                  {customer.name?.charAt(0) || "C"}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {customer.name || "Nombre no disponible"}
                </h3>
                <p className="text-gray-600">
                  {customer.email || "Email no disponible"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Nombre
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.name || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Teléfono/Celular
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.cellphone || "-"}
                </div>
              </div>

              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Correo Electrónico
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.email || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID de Rating
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.rating_id || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Fecha de Creación
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.created_at
                    ? new Date(customer.created_at).toLocaleDateString()
                    : "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Última Actualización
                </label>
                <div className="input w-full bg-gray-50">
                  {customer.updated_at
                    ? new Date(customer.updated_at).toLocaleDateString()
                    : "-"}
                </div>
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

export default ViewCustomerModal;
