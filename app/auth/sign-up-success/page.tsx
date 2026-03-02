export default function SuccessPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black p-6 text-center">
      <div className="max-w-md space-y-4">
        <h1 className="text-3xl font-bold text-white">¡Registro completado!</h1>
        <p className="text-zinc-400">
          Gracias por registrarte. Hemos enviado un enlace de confirmación a tu correo electrónico para validar tu cuenta.
        </p>
        <div className="pt-4 text-xs text-zinc-600">
          Ya puedes cerrar esta ventana.
        </div>
      </div>
    </div>
  );
}
