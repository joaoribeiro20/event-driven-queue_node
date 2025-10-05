import express from "express";
import swaggerUi from "swagger-ui-express";
import userRoutes from "./routes/user.routes";
import swaggerDocument from "./swagger.json";
import "./events/user/user.listener";

const app = express();
app.use(express.json());

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rotas
app.use("/users", userRoutes);

// Inicia o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server rodando em http://localhost:${PORT}`);
  console.log(`📑 Swagger rodando em http://localhost:${PORT}/api-docs`);
});
