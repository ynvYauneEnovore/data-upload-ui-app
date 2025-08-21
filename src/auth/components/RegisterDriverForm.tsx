import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createDriver } from "../../modules/driver/services/driver.service";
import { Toaster, toast } from "react-hot-toast";
import { DriverState } from "../../modules/driver/models/state.enum";
import {
  FiUser,
  FiPhone,
  FiCalendar,
  FiMapPin,
  FiDroplet,
  FiFileText,
  FiAward,
} from "react-icons/fi";

export default function CreateDriverPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    ci: "1234567",
    license_category: "A",
    blood_tipe: "O+",
    cellphone: "+591",
    address: "Av.",
    photo: "https://example.com/photo.jpg",
    birthday: "1999-01-01",
    real_time_locations_id: "5c518139-f2cd-49bb-af5d-5bb8ad96c946",
    rating_id: "44b8d541-7a36-439f-ae91-611fc9f9f03e",
    state: DriverState.Inactivo,
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await createDriver(form);
      toast.success("Conductor creado exitosamente", {
        duration: 1000,
      });
      setTimeout(() => navigate("/login"), 1000);
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Error al crear conductor");
      toast.error("Error al crear conductor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 grow">
      <Toaster position="top-right" />
      <div className="flex justify-center items-center p-8 lg:p-10 order-2 lg:order-1">
        <div className="card w-full p-8 bg-white rounded-xl shadow-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center pb-2">
              <h3 className="text-lg font-medium text-gray-900 leading-none">
                Registrar Nuevo Conductor
              </h3>
              <div className="flex items-center justify-center font-medium mt-2">
                <span className="text-2sm text-gray-700 me-1.5">
                  Completa todos los campos requeridos para registrar un nuevo
                  conductor en el sistema.
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="first_name"
                  className="form-label text-gray-900"
                >
                  Nombre <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="first_name"
                    name="first_name"
                    type="text"
                    value={form.first_name}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Ej: Juan"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="last_name" className="form-label text-gray-900">
                  Apellido <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiUser className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="last_name"
                    name="last_name"
                    type="text"
                    value={form.last_name}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Ej: Pérez"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="ci" className="form-label text-gray-900">
                  Cédula de Identidad <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiFileText className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="ci"
                    name="ci"
                    type="text"
                    value={form.ci}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Ej: 12345678"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="license_category"
                  className="form-label text-gray-900"
                >
                  Categoría de Licencia <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiAward className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="license_category"
                    name="license_category"
                    value={form.license_category}
                    onChange={handleChange}
                    required
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none bg-white"
                  >
                    <option value="M">Motociclista</option>
                    <option value="P">Particular </option>
                    <option value="A">Profesional A</option>
                    <option value="B">Profesional B</option>
                    <option value="C">Profesional C</option>
                    <option value="T">Motorista</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="cellphone" className="form-label text-gray-900">
                  Teléfono Celular
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiPhone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="cellphone"
                    name="cellphone"
                    type="tel"
                    value={form.cellphone}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Ej: +59170000000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="blood_tipe"
                  className="form-label text-gray-900"
                >
                  Tipo de Sangre
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiDroplet className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="blood_tipe"
                    name="blood_tipe"
                    value={form.blood_tipe}
                    onChange={handleChange}
                    className="input block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none bg-white"
                  >
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="address" className="form-label text-gray-900">
                  Dirección
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={form.address}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                    placeholder="Ej: Av. Siempre Viva 123"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="birthday" className="form-label text-gray-900">
                  Fecha de Nacimiento
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiCalendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="birthday"
                    name="birthday"
                    type="date"
                    value={form.birthday}
                    onChange={handleChange}
                    className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-50 rounded-lg text-red-600 text-sm">
                {error}
              </div>
            )}

            <div className="flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={() => navigate("/drivers")}
                className="px-6 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                disabled={loading}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={
                  loading ||
                  !form.first_name ||
                  !form.last_name ||
                  !form.ci ||
                  !form.license_category
                }
                className={`px-6 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${
                  loading ||
                  !form.first_name ||
                  !form.last_name ||
                  !form.ci ||
                  !form.license_category
                    ? "opacity-70 cursor-not-allowed"
                    : ""
                }`}
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Procesando...
                  </span>
                ) : (
                  "Registrar Conductor"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <div className="lg:rounded-xl lg:border lg:border-gray-200 lg:m-5 order-1 lg:order-2 bg-top xxl:bg-center xl:bg-cover bg-no-repeat branded-bg">
        <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-xl shadow-lg overflow-hidden h-full flex flex-col p-12 text-white">
          <div className="mb-8">
            <img
              src="/public/media/all/logo_blank_mi_taxi.png"
              alt="Logo Mi Taxi"
              className="h-10"
            />
          </div>
          <div className="flex-grow flex flex-col justify-center">
            <h2 className="text-3xl font-bold mb-4">
              Sistema de Gestión de Conductores
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Administra de manera eficiente toda la información de tus
              conductores con nuestra plataforma segura y confiable.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <svg
                  className="h-6 w-6 text-red-200 mr-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Registro rápido y seguro de conductores</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-6 w-6 text-red-200 mr-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Información centralizada y accesible</span>
              </li>
              <li className="flex items-start">
                <svg
                  className="h-6 w-6 text-red-200 mr-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <span>Interfaz intuitiva y fácil de usar</span>
              </li>
            </ul>
          </div>
          <div className="mt-8 pt-8 border-t border-red-500">
            <p className="text-red-200">
              ¿Necesitas ayuda?{" "}
              <a href="#" className="text-white font-medium hover:underline">
                Contacta a nuestro equipo
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
