import React, { useState, useEffect } from "react";
import axios from "axios";
import { updateUser } from "../services/user.service";
import { User } from "../models/user.interface";
import { toast } from "react-hot-toast";

interface ModalEditUserProps {
  user: User;
  onClose: () => void;
  onUserUpdated: (updatedUser: User) => void;
}

interface Country {
  name: string;
  code: string;
  callingCode: string;
  flag: string;
}

const EditUserModal: React.FC<ModalEditUserProps> = ({
  user,
  onClose,
  onUserUpdated,
}) => {
  const [formData, setFormData] = useState<Partial<User>>(user);
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+591");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    if (user.cellphone) {
      const match = user.cellphone.match(/^(\+\d+)(\d+)/);
      if (match) {
        setSelectedCountryCode(match[1]);
        setFormData((prev) => ({
          ...prev,
          cellphone: match[2],
        }));
      }
    }

    const fetchCountries = async () => {
      try {
        const response = await axios.get("https://restcountries.com/v3.1/all");
        const countriesData = response.data
          .map((country: any) => ({
            name: country.name.common,
            flag: country.flag,
            code: country.cca2,
            callingCode:
              country.idd.root +
              (country.idd.suffixes ? country.idd.suffixes[0] : ""),
          }))
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name));

        setCountries(countriesData);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, [user]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCountryCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCountryCode(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const userData = {
        ...formData,
        cellphone: selectedCountryCode + (formData.cellphone || ""),
        ...(newPassword && { password: newPassword }),
      };

      const updatedUser = await updateUser(user.id, userData as User);

      setTimeout(() => {
        onUserUpdated(updatedUser);
        onClose();
        toast.success("Usuario actualizado exitosamente");
      }, 500);
    } catch (error) {
      console.error("Error al actualizar el usuario:", error);
      toast.error("Error al actualizar el usuario");
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-lg"
        aria-hidden="true"
      />

      <div className="relative bg-white rounded-3xl shadow-lg w-full max-w-xl max-h-[90vh] overflow-hidden flex flex-col border border-gray-300">
        <div className="flex items-center justify-between p-6 border-b border-gray-300">
          <h2 className="text-2xl font-semibold text-gray-800">
            Editar usuario
          </h2>
          <button
            className="text-gray-600 hover:text-red-500 transition-colors"
            onClick={onClose}
          >
            <i className="ki-outline ki-cross"></i>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 p-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="rounded-full size-16 shrink-0 bg-gray-200 flex items-center justify-center">
                  <span className="text-xl font-medium text-gray-600">
                    {formData.frist_name?.charAt(0)}
                    {formData.last_name?.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {formData.frist_name} {formData.last_name}
                  </h3>
                  <p className="text-gray-600">{formData.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Nombre <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese el nombre"
                    type="text"
                    name="frist_name"
                    value={formData.frist_name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Apellido <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese el apellido"
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Correo Electrónico <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese el correo electrónico"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Rol <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="input w-full"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="user">Usuario</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Estado <span className="text-red-500">*</span>
                  </label>
                  <select
                    className="input w-full"
                    name="status"
                    onChange={handleInputChange}
                    required
                  >
                    <option value="1">Activo</option>
                    <option value="0">Inactivo</option>
                  </select>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Teléfono/Celular
                  </label>
                  <div className="flex gap-2">
                    <select
                      className="input w-1/4 min-w-[120px]"
                      value={selectedCountryCode}
                      onChange={handleCountryCodeChange}
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.callingCode}>
                          {country.flag} {country.callingCode} {country.name}
                        </option>
                      ))}
                    </select>
                    <input
                      className="input flex-1"
                      placeholder="Ingrese el número de teléfono"
                      type="tel"
                      name="cellphone"
                      value={formData.cellphone}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Dirección
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese la dirección"
                    type="text"
                    name="address"
                    value={formData.address || ""}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Nueva Contraseña
                  </label>
                  <div className="relative">
                    <input
                      className="input w-full pr-10"
                      placeholder="Ingrese nueva contraseña (opcional)"
                      type={isPasswordVisible ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                      onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                    >
                      <i
                        className={`ki-outline ki-${
                          isPasswordVisible ? "eye-off" : "eye"
                        }`}
                      ></i>
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Dejar en blanco para mantener la contraseña actual
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-300">
              <button
                type="button"
                className="px-6 py-3 text-gray-600 hover:text-gray-800 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-all font-medium"
                onClick={onClose}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Guardar Cambios
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditUserModal;
