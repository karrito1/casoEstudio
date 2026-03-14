import express from "express";
import cors from "cors";
import predioRt from "./src/routes/predioRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.status(200).send("API Encendida");
});

// Rutas correctamente montadas
app.use("/", predioRt);


export default app;
