"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { trpc } from "@/utils/trpc";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await trpc.auth.register.mutate({ name, email, password });
      // Login automático
      const res = await signIn("credentials", { email, password, redirect: false });
      setLoading(false);
      if (!res?.error) router.push("/dashboard");
      else alert("❌ Error al iniciar sesión después del registro");
    } catch (err: any) {
      setLoading(false);
      alert(err.message || "❌ Error al registrar usuario");
    }
  };

  return (
    <main className= "min-h-screen flex flex-col items-center justify-center bg-gray-50 px-6" >
    <motion.div
        initial={ { opacity: 0, y: 20 } }
  animate = {{ opacity: 1, y: 0 }
}
transition = {{ duration: 0.4 }}
className = "w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
  >
  <h1 className="text-3xl font-bold text-center mb-2" > Regístrate </h1>

    < form onSubmit = { handleRegister } className = "space-y-4" >
      <input
            type="text"
placeholder = "Nombre"
value = { name }
onChange = {(e) => setName(e.target.value)}
required
className = "w-full border px-4 py-2 rounded-lg"
  />
  <input
            type="email"
placeholder = "Email"
value = { email }
onChange = {(e) => setEmail(e.target.value)}
required
className = "w-full border px-4 py-2 rounded-lg"
  />
  <input
            type="password"
placeholder = "Contraseña"
value = { password }
onChange = {(e) => setPassword(e.target.value)}
required
className = "w-full border px-4 py-2 rounded-lg"
  />

  <Button type="submit" disabled = { loading } className = "w-full py-2 bg-blue-600 text-white rounded-lg" >
    { loading? "Registrando...": "Registrarse" }
    </Button>
    </form>

    < p className = "text-center text-sm mt-6" >
          ¿Ya tienes una cuenta ? { " "}
  < Link href = "/login" className = "text-blue-600 hover:text-blue-700" >
    Inicia sesión
      </Link>
      </p>
      </motion.div>
      </main>
  );
}
