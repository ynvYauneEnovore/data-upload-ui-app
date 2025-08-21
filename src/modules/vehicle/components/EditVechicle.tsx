import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { updateVehicle } from "../services/vehicle.service";
import { Vehicle } from "../models/vehicle.interface";

interface ModalEditVehicleProps {
  vehicle: Vehicle;
  onClose: () => void;
  onVehicleUpdated: (updatedVehicle: Vehicle) => void;
}

const EditVehicleModal: React.FC<ModalEditVehicleProps> = ({
  vehicle,
  onClose,
  onVehicleUpdated,
}) => {
  const [formData, setFormData] = useState<Partial<Vehicle>>(vehicle);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formComplet = {
        plate: formData.plate,
        brand: formData.brand,
        model: formData.model,
        color: formData.color,
        capacity: formData.capacity,
        state: formData.state,
        photo: formData.photo,
      };
      const updatedVehicle = await updateVehicle(vehicle.id, formComplet);
      toast.success("Vehículo actualizado exitosamente");
      onVehicleUpdated(updatedVehicle);
      onClose();
    } catch (error) {
      console.error("Error al actualizar el vehículo:", error);
      toast.error("Error al actualizar el vehículo");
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

      <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <h2 className="text-2xl font-semibold text-gray-800">
            Editar vehículo
          </h2>
          <button
            className="text-gray-600 hover:text-red-500 transition-colors"
            onClick={onClose}
            disabled={loading}
          >
            <i className="ki-outline ki-cross"></i>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="rounded-lg size-16 shrink-0 flex items-center justify-center"
                  style={{
                    backgroundColor: `${formData.color}33`,
                    borderLeft: `4px solid ${formData.color}`,
                  }}
                >
                  <span
                    className="text-xl font-medium"
                    style={{ color: formData.color }}
                  >
                    {formData.brand?.charAt(0)}
                    {formData.model?.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {formData.brand} {formData.model}
                  </h3>
                  <p className="text-gray-600 uppercase">{formData.plate}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Placa <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full uppercase"
                    placeholder="Ej: ABC123"
                    type="text"
                    name="plate"
                    value={formData.plate}
                    onChange={handleInputChange}
                    required
                    maxLength={10}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Marca <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ej: Toyota"
                    type="text"
                    name="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Modelo <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ej: Corolla"
                    type="text"
                    name="model"
                    value={formData.model}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Capacidad <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Número de pasajeros"
                    type="number"
                    name="capacity"
                    min="1"
                    max="20"
                    value={formData.capacity}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Color <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      className="w-10 h-10 rounded-md cursor-pointer"
                    />
                    <input
                      className="input flex-1"
                      placeholder="Nombre del color o código HEX"
                      type="text"
                      name="color"
                      value={formData.color}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Estado <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="input w-full"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="Activo">Activo</option>
                    <option value="Mantenimiento">En mantenimiento</option>
                    <option value="Inactivo">Inactivo</option>
                  </select>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Foto URL
                  </label>
                  <input
                    className="input w-full"
                    placeholder="https://ejemplo.com/foto.jpg"
                    type="text"
                    name="photo"
                    value={formData.photo || ""}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-300">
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
                className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="ki-outline ki-loading animate-spin mr-2"></i>
                    Guardando...
                  </>
                ) : (
                  "Guardar Cambios"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditVehicleModal;
