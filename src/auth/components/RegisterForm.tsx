import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../api/user.service";
import "./../styles/BgLogin.css";
import { Toaster, toast } from "react-hot-toast";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    frist_name: "",
    last_name: "",
    email: "",
    password: "",
    cellphone: "+59170000000",
    address: "Av. Example 742",
    role: "user",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await createUser(form);
      toast.success("Usuario creado exitosamente", {
        duration: 3000,
      });
      navigate("/login");
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Error al registrar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 grow">
      <div className="flex justify-center items-center p-8 lg:p-10 order-2 lg:order-1">
        <div className="card max-w-[370px] w-full">
          <form
            onSubmit={handleSubmit}
            className="card-body flex flex-col gap-5 p-8"
          >
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 leading-none">
                Registrarte
              </h3>
              <div className="flex items-center justify-center font-medium mt-2">
                <span className="text-2sm text-gray-700 me-1.5">
                  ¿Ya tienes una cuenta?
                </span>
                <a
                  className="text-2sm link cursor-pointer text-danger"
                  onClick={() => navigate("/login")}
                >
                  Iniciar sesión
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label className="form-label text-gray-900">Nombre</label>
              <input
                className="input"
                name="frist_name"
                placeholder="Nombre"
                type="text"
                value={form.frist_name}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="form-label text-gray-900">Apellido</label>
              <input
                className="input"
                name="last_name"
                placeholder="Apellido"
                type="text"
                value={form.last_name}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="form-label text-gray-900">
                Correo electronico
              </label>
              <input
                className="input"
                name="email"
                placeholder="email@email.com"
                type="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="form-label text-gray-900">Clave</label>
              <input
                className="input"
                name="password"
                type="password"
                placeholder="Clave"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            {error && (
              <div className="text-sm text-red-600 text-center">{error}</div>
            )}

            <button
              className="btn btn-danger flex justify-center grow"
              type="submit"
              disabled={loading}
            >
              {loading ? "Registrando..." : "Registrarse"}
            </button>
          </form>
        </div>
      </div>

      <div className="lg:rounded-xl lg:border lg:border-gray-200 lg:m-5 order-1 lg:order-2 bg-top xxl:bg-center xl:bg-cover bg-no-repeat branded-bg">
        <div className="flex flex-col p-8 lg:p-16 gap-4">
          <a href="/">
            <img
              className="h-[28px] max-w-none"
              src="/public/media/all/logo_red_mi_taxi.svg"
              alt="Logo"
            />
          </a>
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-semibold text-gray-900">Mi Taxi</h3>
            <div className="text-base font-medium text-gray-600">
              Un sistema de autenticación robusto y seguro.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
