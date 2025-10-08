import express from "express";
import dotenv from "dotenv";
import cors from "cors"; // <-- importa cors
import matricesRoutes from "./routes/matrices.routes.ts";

dotenv.config();

const app = express();
app.use(express.json());

// Habilitar CORS para todos los orígenes
app.use(cors());

// Rutas
app.use("/api/matrices", matricesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});
