import React, { useState, useEffect } from "react";
import axios from "axios";
import { createUser } from "../services/user.service";
import { User } from "../models/user.interface";
import { toast } from "react-hot-toast";

interface ModalAddUserProps {
  onClose: () => void;
  onUserAdded: () => void;
}

interface Country {
  name: string;
  code: string;
  callingCode: string;
  flag: string;
}

const AddUserModal: React.FC<ModalAddUserProps> = ({
  onClose,
  onUserAdded,
}) => {
  const [formData, setFormData] = useState<Partial<User>>({
    frist_name: "",
    last_name: "",
    email: "",
    role: "user",
    cellphone: "",
    address: "",
  });

  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+591");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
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

        const bolivia = countriesData.find(
          (country: Country) => country.code === "BO"
        );
        if (bolivia) {
          setSelectedCountryCode(bolivia.callingCode);
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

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

    if (password !== confirmPassword) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    const fullPhoneNumber = selectedCountryCode + formData.cellphone;

    try {
      const userData = {
        ...formData,
        cellphone: fullPhoneNumber,
        password: password,
      };

      const response = await createUser(userData as User);

      if (response) {
        setTimeout(() => {
          onUserAdded();
          onClose();
        }, 500);
      }
    } catch (error) {
      console.error("Error al crear el usuario:", error);
      toast.error("Error al crear el usuario");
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
            Agregar usuario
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
                    Contraseña <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese la contraseña"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Confirmar Contraseña <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Confirme la contraseña"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={6}
                  />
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
                    Dirección
                  </label>
                  <input
                    className="input w-full"
                    placeholder="Ingrese la dirección"
                    type="text"
                    name="address"
                    value={formData.address}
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
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-all font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddUserModal;
