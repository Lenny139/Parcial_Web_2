import { Router } from "express";

import { CitaController } from "./cita-controller";

const router = Router();
const controller = new CitaController();

router.get("/citas", controller.index);
router.get("/citas/nueva", controller.showForm);
router.post("/citas", controller.create);
router.get("/citas/:id/editar", controller.showEditForm);
router.post("/citas/:id", controller.update);
router.get("/citas/:id/eliminar", controller.confirmDelete);
router.delete("/citas/:id", controller.destroy);

export default router;
