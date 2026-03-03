"use client";
import { createClient } from "@/lib/supabase/client"; // Ajustado a tu carpeta 'lib'
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      alert("Error: " + error.message);
    } else {
      router.push("/usuarios"); // ¡Te manda directo a la gestión!
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-6">
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold text-white mb-6 text-center">Acceso Trabajador</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            name="email"
            type="email" 
            placeholder="Correo" 
            required
            className="w-full px-4 py-2 bg-zinc-900 text-white rounded border border-zinc-700 focus:outline-none focus:border-zinc-500"
          />
          <input 
            name="password"
            type="password" 
            placeholder="Contraseña" 
            required
            className="w-full px-4 py-2 bg-zinc-900 text-white rounded border border-zinc-700 focus:outline-none focus:border-zinc-500"
          />
          <button 
            type="submit"
            className="w-full py-2 bg-white text-black font-semibold rounded hover:bg-zinc-200 transition"
          >
            Ingresar
          </button>
        </form>
        <p className="text-zinc-500 text-xs mt-4 text-center">
          Ingresa tus credenciales para gestionar el sistema.
        </p>
      </div>
    </div>
  );
}