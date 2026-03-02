import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { SignUpForm } from "@/components/sign-up-form";

// --- ACCIÓN DE SERVIDOR PARA ELIMINAR ---
async function eliminarUsuario(id: string) {
  "use server";
  const supabase = await createClient();
  // Borramos de la tabla profiles
  const { error } = await supabase
    .from("profiles")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error al eliminar:", error.message);
    return;
  }

  // Forzamos a Next.js a volver a cargar los datos de la lista
  revalidatePath("/usuarios");
}

// --- COMPONENTE DE LA LISTA ---
async function ListaUsuariosData() {
  const supabase = await createClient();
  
  // CAMBIO: Usamos "profiles" y re-activamos el ordenamiento
  const { data: usuarios, error } = await supabase
    .from('profiles') 
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return <p className="text-red-500">Error: {error.message}</p>;

  return (
    <div className="flex flex-col gap-4">
      {usuarios?.map((user: any) => (
        <div key={user.id} className="p-4 border border-zinc-800 rounded-lg bg-zinc-900/50 flex justify-between items-center group">
          <div>
           {/* 1. Muestra el nombre completo */}
            <p className="font-bold text-emerald-400">
              {user.nombre || "Cliente sin nombre"}
            </p>
            {/* 2. Muestra el correo electrónico */}
            <p className="text-sm text-zinc-400">{user.email}</p>
            {/* 3. NUEVA LÍNEA: Muestra el teléfono */}
            <p className="text-xs text-zinc-500 mt-1">
              📞 {user.telefono || "Sin teléfono"}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <form action={async () => {
              "use server";
              await eliminarUsuario(user.id);
            }}>
              <button className="text-zinc-500 hover:text-red-400 transition-colors text-xs p-2">
                Eliminar
              </button>
            </form>
          </div>
        </div>
      ))} 
      {usuarios?.length === 0 && (
        <p className="text-zinc-500 italic text-center py-10">No hay usuarios registrados aún.</p>
      )}
    </div>
  );
}

// --- PÁGINA PRINCIPAL DE GESTIÓN ---
export default function GestionPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12 border-b border-zinc-800 pb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Panel de Gestión</h1>
          <span className="bg-emerald-500/10 text-emerald-500 text-xs px-3 py-1 rounded-full border border-emerald-500/20">
            Trabajador Activo
          </span>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <section>
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Registrar Nuevo Usuario
            </h2>
            <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-800 shadow-xl">
              <SignUpForm />
            </div>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Usuarios Registrados
            </h2>
            <Suspense fallback={<p className="text-zinc-500 italic">Cargando base de datos...</p>}>
              <ListaUsuariosData />
            </Suspense>
          </section>
        </div>
      </div>
    </div>
  );
}