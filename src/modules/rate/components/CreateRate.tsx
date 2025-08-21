import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { createRate } from "../services/rate.service";
import { Rate } from "../models/rate.interface";

interface ModalAddRateProps {
  onClose: () => void;
  onRateAdded: () => void;
}

const AddRateModal: React.FC<ModalAddRateProps> = ({
  onClose,
  onRateAdded,
}) => {
  const [formData, setFormData] = useState<Partial<Rate>>({
    service_type: "",
    base_rate: 0,
    cost_per_km: 0,
    validity_from: new Date(),
    validity_until: new Date(),
  });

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

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: new Date(value),
    });
  };

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: Number(value),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Validar fechas
      if (
        new Date(formData.validity_from!) > new Date(formData.validity_until!)
      ) {
        toast.error("La fecha de inicio no puede ser mayor a la fecha de fin");
        return;
      }

      // Validar campos requeridos
      if (
        !formData.service_type ||
        formData.base_rate === undefined ||
        formData.cost_per_km === undefined
      ) {
        toast.error("Por favor complete todos los campos requeridos");
        return;
      }

      const rateData = {
        service_type: formData.service_type,
        base_rate: formData.base_rate,
        cost_per_km: formData.cost_per_km,
        validity_from: formData.validity_from,
        validity_until: formData.validity_until,
      };

      await createRate(rateData as Rate);
      toast.success("Tarifa creada exitosamente");
      onRateAdded();
      onClose();
    } catch (error) {
      console.error("Error al crear la tarifa:", error);
      toast.error("Error al crear la tarifa");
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
            Agregar tarifa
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tipo de Servicio <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="input w-full"
                    name="service_type"
                    value={formData.service_type}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccione un tipo de servicio</option>
                    <option value="Estandar">Estándar</option>
                    <option value="Premium">Premium</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tarifa Base <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      $
                    </span>
                    <input
                      className="input w-full pl-8"
                      placeholder="0.00"
                      type="number"
                      name="base_rate"
                      min="0"
                      step="0.01"
                      value={formData.base_rate}
                      onChange={handleNumberChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Costo por km <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                      $
                    </span>
                    <input
                      className="input w-full pl-8"
                      placeholder="0.00"
                      type="number"
                      name="cost_per_km"
                      min="0"
                      step="0.01"
                      value={formData.cost_per_km}
                      onChange={handleNumberChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Válida desde <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    type="date"
                    name="validity_from"
                    value={
                      formData.validity_from?.toISOString().split("T")[0] || ""
                    }
                    onChange={handleDateChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Válida hasta <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    type="date"
                    name="validity_until"
                    value={
                      formData.validity_until?.toISOString().split("T")[0] || ""
                    }
                    onChange={handleDateChange}
                    required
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
                  "Guardar"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRateModal;
