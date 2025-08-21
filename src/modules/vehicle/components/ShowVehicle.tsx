import React from "react";
import { Vehicle } from "../models/vehicle.interface";

interface ModalViewVehicleProps {
  vehicle: Vehicle;
  onClose: () => void;
}

const ViewVehicleModal: React.FC<ModalViewVehicleProps> = ({
  vehicle,
  onClose,
}) => {
  const getStatusBadge = (status: string) => {
    const statusStyles = {
      available: "bg-green-100 text-green-800 border-green-300",
      maintenance: "bg-yellow-100 text-yellow-800 border-yellow-300",
      in_use: "bg-blue-100 text-blue-800 border-blue-300",
      out_of_service: "bg-red-100 text-red-800 border-red-300",
    };

    const statusText = {
      available: "Disponible",
      maintenance: "En mantenimiento",
      in_use: "En uso",
      out_of_service: "Fuera de servicio",
    };

    const styleClass =
      statusStyles[status as keyof typeof statusStyles] ||
      statusStyles.available;
    const text =
      statusText[status as keyof typeof statusText] || statusText.available;

    return (
      <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${styleClass}`}
      >
        {text}
      </span>
    );
  };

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
            Detalles del Vehículo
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
              <div
                className="rounded-lg size-16 shrink-0 flex items-center justify-center"
                style={{
                  backgroundColor: `${vehicle.color}33`,
                  borderLeft: `4px solid ${vehicle.color}`,
                }}
              >
                <span
                  className="text-xl font-medium"
                  style={{ color: vehicle.color }}
                >
                  {vehicle.brand?.charAt(0)}
                  {vehicle.model?.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {vehicle.brand} {vehicle.model}
                </h3>
                <p className="text-gray-600">{vehicle.plate}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Placa
                </label>
                <div className="input w-full bg-gray-50 uppercase">
                  {vehicle.plate}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Marca
                </label>
                <div className="input w-full bg-gray-50">{vehicle.brand}</div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Modelo
                </label>
                <div className="input w-full bg-gray-50">{vehicle.model}</div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Color
                </label>
                <div className="flex items-center gap-3">
                  <div
                    className="w-6 h-6 rounded-md border border-gray-300"
                    style={{ backgroundColor: vehicle.color }}
                  />
                  <div className="input flex-1 bg-gray-50">{vehicle.color}</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Capacidad
                </label>
                <div className="input w-full bg-gray-50">
                  {vehicle.capacity} pasajeros
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Estado
                </label>
                <div className="input w-full bg-gray-50">
                  {getStatusBadge(vehicle.state)}
                </div>
              </div>

              {vehicle.photo && (
                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-500">
                    Foto del Vehículo
                  </label>
                  <div className="mt-2">
                    <img
                      src={vehicle.photo}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      className="rounded-lg w-full h-48 object-cover border border-gray-200"
                    />
                  </div>
                </div>
              )}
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

export default ViewVehicleModal;
