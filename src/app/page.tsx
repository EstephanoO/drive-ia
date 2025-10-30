"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900 px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-xl"
      >
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
          Bienvenido a Drive AI
        </h1>
        <p className="text-gray-600 mb-8 text-lg">
          Gestiona tus equipos, proyectos y archivos en un solo lugar — rápido, colaborativo y moderno.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={() => router.push("/login")}
            className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-8 py-6 rounded-xl shadow-md"
          >
            Iniciar sesión
          </Button>
          <Button
            onClick={() => router.push("/register")}
            variant="outline"
            className="text-lg px-8 py-6 rounded-xl border-gray-300 hover:bg-gray-100"
          >
            Crear cuenta
          </Button>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Drive AI — Todos los derechos reservados
      </footer>
    </main>
  );
}
