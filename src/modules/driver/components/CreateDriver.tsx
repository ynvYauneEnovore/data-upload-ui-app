import React, { useState } from "react";
import { IDriver } from "../models/driver.interface";
import { createDriver } from "../services/driver.service";
import { toast } from "react-hot-toast";
import { DriverState } from "../models/state.enum";

interface CreateDriverModalProps {
  onClose: () => void;
  onDriverAdded: () => void;
}

const CreateDriverModal: React.FC<CreateDriverModalProps> = ({
  onClose,
  onDriverAdded,
}) => {
  const [newDriver, setNewDriver] = useState<
    Omit<IDriver, "state"> & { state?: DriverState }
  >({
    first_name: "",
    last_name: "",
    ci: "",
    blood_tipe: "",
    cellphone: "",
    address: "",
    photo: "",
    license_category: "",
    birthday: "",
    state: DriverState.Activo,
    real_time_locations_id: "",
    rating_id: "",
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setNewDriver((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createDriver(newDriver);
      toast.success("Driver creado correctamente");
      onDriverAdded();
      onClose();
    } catch (error) {
      console.error("Error al crear driver:", error);
      toast.error("Error al crear driver");
    } finally {
      setLoading(false);
    }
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
            Crear Nuevo Driver
          </h2>
          <button
            className="text-gray-600 hover:text-red-500 transition-colors"
            onClick={onClose}
          >
            <i className="ki-outline ki-cross"></i>
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Nombre *
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={newDriver.first_name}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Apellido *
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={newDriver.last_name}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  CI *
                </label>
                <input
                  type="text"
                  name="ci"
                  value={newDriver.ci}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Categoría de Licencia *
                </label>
                <input
                  type="text"
                  name="license_category"
                  value={newDriver.license_category}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Grupo Sanguíneo
                </label>
                <input
                  type="text"
                  name="blood_tipe"
                  value={newDriver.blood_tipe}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Teléfono
                </label>
                <input
                  type="tel"
                  name="cellphone"
                  value={newDriver.cellphone}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Dirección
                </label>
                <input
                  type="text"
                  name="address"
                  value={newDriver.address}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Foto (URL)
                </label>
                <input
                  type="text"
                  name="photo"
                  value={newDriver.photo}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Fecha de Nacimiento
                </label>
                <input
                  type="date"
                  name="birthday"
                  value={newDriver.birthday}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Estado *
                </label>
                <select
                  name="state"
                  value={newDriver.state}
                  onChange={handleInputChange}
                  className="select w-full"
                  required
                >
                  {Object.entries(DriverState).map(([key, val]) => (
                    <option key={key} value={key}>
                      {key}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID Ubicación en Tiempo Real
                </label>
                <input
                  type="text"
                  name="real_time_locations_id"
                  value={newDriver.real_time_locations_id}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID de Rating
                </label>
                <input
                  type="text"
                  name="rating_id"
                  value={newDriver.rating_id}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-300 mt-6">
              <button
                type="button"
                className="px-6 py-3 text-gray-600 hover:text-gray-800 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-medium"
                onClick={onClose}
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-3 text-white bg-red-500 rounded-xl hover:bg-red-600 transition-all font-medium disabled:bg-red-300"
                disabled={
                  loading ||
                  !newDriver.first_name ||
                  !newDriver.last_name ||
                  !newDriver.ci
                }
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <i className="ki-outline ki-loading-circle ki-solid animate-spin"></i>{" "}
                    Creando...
                  </span>
                ) : (
                  "Crear Driver"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateDriverModal;
