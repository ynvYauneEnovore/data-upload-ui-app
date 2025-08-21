import { FormEvent, useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useNavigate, useLocation } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import { Eye, EyeOff, ArrowRight, Shield, Clock, Zap } from "lucide-react";

export default function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname || "/dashboard";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ username, password });
      toast.success("Inicio de sesión exitoso");
      navigate(from, { replace: true });
    } catch (err: any) {
      setError(err.response?.data?.message ?? "Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-black flex">
      <div className="flex-1 flex items-center justify-center px-6 py-12 lg:px-8 order-2 lg:order-1">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h3 className="text-3xl font-bold text-white mb-2">
              Iniciar sesión
            </h3>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                <p className="text-red-400 text-sm font-medium">{error}</p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Nombre o email
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 backdrop-blur-sm"
                placeholder="admin@mail.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Clave
                </label>
                <button
                  type="button"
                  className="text-sm text-blue-500 hover:text-blue-400 font-medium transition-colors duration-200"
                >
                  Olvidaste tu clave?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl text-black placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all duration-200 backdrop-blur-sm pr-12"
                  placeholder="Ingresar tu clave"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-300 transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600 bg-gray-900 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
              />
              <label className="ml-2 text-sm text-gray-300">Recordármelo</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-blue-500/25"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Acceder</span>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex lg:flex-1 relative bg-gradient-to-br from-gray-900 via-black to-gray-900 order-1 lg:order-2">
        <div className="flex flex-col justify-center px-12 xl:px-16 relative z-10">
          <div className="space-y-6">
            <div className="flex items-center text-gray-300">
              <div className="w-12 h-12 bg-blue-600/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4 border border-blue-500/20">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-lg font-medium">Seguridad Avanzada</span>
            </div>

            <div className="flex items-center text-gray-300">
              <div className="w-12 h-12 bg-blue-600/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4 border border-blue-500/20">
                <Clock className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-lg font-medium">Acceso Continuo</span>
            </div>

            <div className="flex items-center text-gray-300">
              <div className="w-12 h-12 bg-blue-600/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4 border border-blue-500/20">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <span className="text-lg font-medium">Alto Rendimiento</span>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-20 w-48 h-48 bg-blue-500/5 rounded-full blur-2xl"></div>

          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        </div>
      </div>
    </div>
  );
}
