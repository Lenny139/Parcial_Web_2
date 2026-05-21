import { Request, Response } from "express";

import { CitaModel } from "./cita-model";

export class CitaController {
  public readonly index = (_req: Request, res: Response): void => {
    try {
      const citas = CitaModel.findAll();
      res.render("citas/index", { citas, titulo: "Mi Agenda" });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public readonly showForm = (_req: Request, res: Response): void => {
    try {
      res.render("citas/form", { cita: null });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public readonly create = (req: Request, res: Response): void => {
    try {
      if (!req.body?.titulo) {
        res.status(400).json({ error: "El titulo es obligatorio" });
        return;
      }

      CitaModel.create(req.body);
      res.redirect("/citas");
    } catch (error) {
      const message = (error as Error).message;
      if (message === "No se puede registrar una cita en el pasado") {
        res.status(422).json({ error: message });
        return;
      }

      res.status(500).json({ error: message });
    }
  };

  public readonly showEditForm = (req: Request, res: Response): void => {
    try {
      const id = Number(req.params.id);
      const cita = CitaModel.findById(id);
      res.render("citas/form", { cita });
    } catch {
      res.sendStatus(404);
    }
  };

  public readonly update = (req: Request, res: Response): void => {
    try {
      const id = Number(req.params.id);
      CitaModel.update(id, req.body);
      res.redirect("/citas");
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };

  public readonly confirmDelete = (req: Request, res: Response): void => {
    try {
      const id = Number(req.params.id);
      const cita = CitaModel.findById(id);
      res.render("citas/confirm-delete", { cita });
    } catch {
      res.sendStatus(404);
    }
  };

  public readonly destroy = (req: Request, res: Response): void => {
    try {
      const id = Number(req.params.id);
      CitaModel.delete(id);
      res.status(200).json({ success: true });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  };
}
