import React, { useState, useEffect } from "react";
import { ICustomer } from "../models/customer.interface";
import { updateCustomer } from "../services/customer.service";
import { toast } from "react-hot-toast";

interface EditCustomerModalProps {
  customer: ICustomer;
  onClose: () => void;
  onCustomerUpdated: () => void;
}

const EditCustomerModal: React.FC<EditCustomerModalProps> = ({
  customer,
  onClose,
  onCustomerUpdated,
}) => {
  const [editedCustomer, setEditedCustomer] = useState<ICustomer>(customer);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setEditedCustomer(customer);
  }, [customer]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEditedCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await updateCustomer(editedCustomer.id!, editedCustomer);
      toast.success("Cliente actualizado correctamente");
      onCustomerUpdated();
      onClose();
    } catch (error) {
      console.error("Error al actualizar cliente:", error);
      toast.error("Error al actualizar cliente");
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
            Editar Cliente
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
              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  Nombre Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  value={editedCustomer.name || ""}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Teléfono/Celular
                </label>
                <input
                  type="tel"
                  name="cellphone"
                  value={editedCustomer.cellphone || ""}
                  onChange={handleInputChange}
                  className="input w-full"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-500">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={editedCustomer.email || ""}
                  onChange={handleInputChange}
                  className="input w-full"
                  required
                />
              </div>

              <div className="space-y-2 col-span-2">
                <label className="block text-sm font-medium text-gray-500">
                  ID de Rating
                </label>
                <input
                  type="text"
                  name="rating_id"
                  value={editedCustomer.rating_id || ""}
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
                  loading || !editedCustomer.name || !editedCustomer.email
                }
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <i className="ki-outline ki-loading-circle ki-solid animate-spin"></i>
                    Actualizando...
                  </span>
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

export default EditCustomerModal;
