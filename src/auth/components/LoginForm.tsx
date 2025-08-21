import { FormEvent, useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useNavigate, useLocation } from "react-router-dom";
import "./../styles/BgLogin.css";
import { Toaster, toast } from "react-hot-toast";

export default function LoginForm() {
  <Toaster position="top-center" reverseOrder={false} />;

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/dashboard";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ username, password });
      toast.success("Inicio de sesión exitoso", {
        duration: 3000,
      });
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  }

  const handleRegister = () => {
    navigate(`/register`);
  };

  return (
    <div className="grid lg:grid-cols-2 grow">
      <div className="flex justify-center items-center p-8 lg:p-10 order-2 lg:order-1">
        <div className="card max-w-[370px] w-full">
          <form
            action="#"
            className="card-body flex flex-col gap-5 p-10"
            id="sign_in_form"
            method="get"
            onSubmit={handleSubmit}
          >
            <div className="text-center mb-2.5">
              <h3 className="text-lg font-medium text-gray-900 leading-none mb-2.5">
                Iniciar sesión
              </h3>

              <div className="flex items-center justify-center font-medium">
                <span className="text-2sm text-gray-700 me-1.5">
                  ¿Necesitas una cuenta?
                </span>
                <a
                  className="text-2sm link cursor-pointer text-danger"
                  onClick={() => handleRegister()}
                >
                  Registrate
                </a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a className="btn btn-light btn-sm justify-center" href="#">
                <img
                  alt=""
                  className="size-3.5 shrink-0"
                  src="media/brand-logos/google.svg"
                />
                Usar Google
              </a>
              <a className="btn btn-light btn-sm justify-center" href="#">
                <img
                  alt=""
                  className="size-3.5 shrink-0 dark:hidden"
                  src="media/brand-logos/apple-black.svg"
                />
                <img
                  alt=""
                  className="size-3.5 shrink-0 light:hidden"
                  src="media/brand-logos/apple-white.svg"
                />
                Usar Apple
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="border-t border-gray-200 w-full"></span>
              <span className="text-2xs text-gray-500 font-medium uppercase">
                O
              </span>
              <span className="border-t border-gray-200 w-full"></span>
            </div>
            <div className="flex flex-col gap-1">
              <label className="form-label font-normal text-gray-900">
                Nombre o email
              </label>
              <input
                className="input"
                placeholder="admin@mail.com"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              {error && (
                <p className="mb-4 text-sm text-red-600 bg-red-100 p-2 rounded">
                  {error}
                </p>
              )}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-1">
                <label className="form-label font-normal text-gray-900">
                  Clave
                </label>
                <a className="text-2sm link shrink-0 text-danger" href="/">
                  Olvidaste tu clave?
                </a>
              </div>
              <div className="input" data-toggle-password="true">
                <input
                  name="user_password"
                  placeholder="Ingresar tu clave"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  className="btn btn-icon"
                  data-toggle-password-trigger="true"
                  type="button"
                >
                  <i className="ki-filled ki-eye text-gray-500 toggle-password-active:hidden"></i>
                  <i className="ki-filled ki-eye-slash text-gray-500 hidden toggle-password-active:block"></i>
                </button>
              </div>
            </div>
            <label className="checkbox-group">
              <input
                className="checkbox checkbox-sm"
                name="check"
                type="checkbox"
                value="1"
              />
              <span className="checkbox-label">Recordármelo </span>
            </label>
            <button className="btn btn-danger flex justify-center grow">
              Acceder
            </button>
          </form>
        </div>
      </div>
      <div className="lg:rounded-xl lg:border lg:border-gray-200 lg:m-5 order-1 lg:order-2 bg-top xxl:bg-center xl:bg-cover bg-no-repeat branded-bg">
        <div className="flex flex-col p-8 lg:p-16 gap-4">
          <a href="html/demo1.html">
            <img
              className="h-[28px] max-w-none"
              src="/public/media/all/logo_red_mi_taxi.svg"
            />
          </a>
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-semibold text-gray-900">
              Lider en el Transporte
            </h3>
            <div className="text-base font-medium text-gray-600">
              Mi Taxi es la plataforma de transporte más confiable y segura,
              conectando a conductores y pasajeros de manera eficiente.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
