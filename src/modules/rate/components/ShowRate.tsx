import React from "react";
import { Rate } from "../models/rate.interface";

interface ModalViewRateProps {
  rate: Rate;
  onClose: () => void;
}

const ViewRateModal: React.FC<ModalViewRateProps> = ({ rate, onClose }) => {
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
            Detalles de la Tarifa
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
                  {rate.service_type?.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {rate.service_type}
                </h3>
                <p className="text-gray-600">
                  Tarifa: ${rate.base_rate.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Tipo de Servicio
                </label>
                <div className="input w-full bg-gray-50">
                  {rate.service_type}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Tarifa Base
                </label>
                <div className="input w-full bg-gray-50">
                  ${rate.base_rate.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Costo por Kilómetro
                </label>
                <div className="input w-full bg-gray-50">
                  ${rate.cost_per_km.toFixed(2)}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Estado
                </label>
                <div className="input w-full bg-gray-50">
                  <span
                    className={`badge ${
                      new Date(rate.validity_until) > new Date()
                        ? "badge-success"
                        : "badge-light"
                    }`}
                  >
                    {new Date(rate.validity_until) > new Date()
                      ? "Activa"
                      : "Expirada"}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Válida desde
                </label>
                <div className="input w-full bg-gray-50">
                  {new Date(rate.validity_from).toLocaleDateString()}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Válida hasta
                </label>
                <div className="input w-full bg-gray-50">
                  {new Date(rate.validity_until).toLocaleDateString()}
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

export default ViewRateModal;
