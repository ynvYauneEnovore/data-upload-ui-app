import React from "react";
import { IDriver } from "../models/driver.interface";
import { DriverState } from "../models/state.enum";

interface ViewDriverModalProps {
  driver: IDriver;
  onClose: () => void;
}

const ViewDriverModal: React.FC<ViewDriverModalProps> = ({
  driver,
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
            Detalles del Driver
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
                  {driver.first_name.charAt(0)}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {driver.first_name} {driver.last_name}
                </h3>
                <p className="text-gray-600">CI: {driver.ci}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Nombre Completo
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.first_name} {driver.last_name}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  CI
                </label>
                <div className="input w-full bg-gray-50">{driver.ci}</div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Categoría de Licencia
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.license_category}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Grupo Sanguíneo
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.blood_tipe || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Teléfono
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.cellphone}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Dirección
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.address || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Fecha de Nacimiento
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.birthday
                    ? new Date(driver.birthday).toLocaleDateString()
                    : "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Estado
                </label>
                <div className="input w-full bg-gray-50">
                  {DriverState[driver.state]}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID Ubicación en Tiempo Real
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.real_time_locations_id || "-"}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID de Rating
                </label>
                <div className="input w-full bg-gray-50">
                  {driver.rating_id || "-"}
                </div>
              </div>

              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Foto
                </label>
                <div className="flex justify-center">
                  {driver.photo ? (
                    <img
                      src={driver.photo}
                      alt="Driver photo"
                      className="h-32 w-32 rounded-full object-cover"
                    />
                  ) : (
                    <div className="h-32 w-32 rounded-full bg-gray-200 flex items-center justify-center">
                      <i className="ki-filled ki-user text-2xl text-gray-400"></i>
                    </div>
                  )}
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

export default ViewDriverModal;
