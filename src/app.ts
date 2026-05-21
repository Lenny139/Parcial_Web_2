import express from "express";
import path from "path";

import citaRoutes from "./cita-routes";

export const createApp = () => {
  const app = express();

  app.use(express.urlencoded({ extended: true }));
  app.use(express.json());

  app.set("view engine", "ejs");
  app.set("views", path.join(__dirname, "views"));

  app.use("/", citaRoutes);

  return app;
};
