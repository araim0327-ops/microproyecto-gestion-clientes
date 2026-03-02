"use server";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function eliminarUsuario(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from("perfiles")
    .delete()
    .eq("id", id);

  if (!error) {
    revalidatePath("/usuarios"); // Esto refresca la lista automáticamente
  }
}