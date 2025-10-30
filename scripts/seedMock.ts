// scripts/seedMock.ts
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma";
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding mock data...");

  // 🔹 1. Crear usuario
  const hashedPassword = await bcrypt.hash("mypassword123", 10);
  const user = await prisma.user.create({
    data: {
      name: "Milaa Dev",
      email: "milaa@example.com",
      password: hashedPassword,
      image: "https://i.pravatar.cc/150?img=5",
    },
  });

  // 🔹 2. Crear organización con equipo
  const org = await prisma.organization.create({
    data: {
      name: "DriveAI Labs",
      users: { create: { userId: user.id, role: "OWNER" } },
      teams: {
        create: {
          name: "Team Alpha",
          members: { create: { userId: user.id, role: "OWNER" } },
          tasks: {
            create: [
              { title: "Diseñar dashboard", description: "Layout general y secciones", ownerId: user.id },
              { title: "Revisión de archivos", description: "Validar uploads y permisos", ownerId: user.id },
            ],
          },
          meetings: {
            create: [
              { title: "Planificación semanal", date: new Date("2025-11-02T10:00:00Z") },
              { title: "Revisión de producto", date: new Date("2025-11-05T15:00:00Z") },
            ],
          },
          messages: {
            create: [
              { content: "Carlos subió un archivo: Informe mensual.pdf", authorId: user.id },
              { content: "Ana completó la tarea: Revisar presupuesto", authorId: user.id },
            ],
          },
          files: {
            create: [
              { name: "propuesta_nueva.docx", path: "/uploads/propuesta_nueva.docx", ownerId: user.id },
              { name: "presupuesto_2025.xlsx", path: "/uploads/presupuesto_2025.xlsx", ownerId: user.id },
            ],
          },
          notifications: {
            create: [
              { type: "TASK", message: "Tienes 2 tareas activas pendientes.", userId: user.id },
              { type: "MEETING", message: "Próxima reunión el 2 de Noviembre.", userId: user.id },
            ],
          },
        },
      },
    },
    include: { teams: true },
  });

  console.log("✅ Mock creado exitosamente:", {
    user: user.email,
    organization: org.name,
    team: org.teams[0].name,
  });
}

main()
  .catch((e) => {
    console.error("❌ Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
