import request from "supertest";

import { createApp } from "../app";
import { CitaModel } from "../cita-model";

jest.mock("../cita-model", () => {
  return {
    CitaModel: {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };
});

describe("Rutas /citas", () => {
  const app = createApp();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("GET /citas debe responder 200 y el HTML debe contener Mi Agenda", async () => {
    (CitaModel.findAll as jest.Mock).mockReturnValue([]);

    const res = await request(app).get("/citas");

    expect(res.status).toBe(200);
    expect(res.text).toContain("Mi Agenda");
  });

  test("POST /citas con datos validos debe redirigir con 302", async () => {
    const futureDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

    (CitaModel.create as jest.Mock).mockReturnValue({
      id: 1,
      titulo: "Consulta",
      fecha: futureDate,
      hora: "10:30",
    });

    const res = await request(app)
      .post("/citas")
      .send({ titulo: "Consulta", fecha: futureDate, hora: "10:30" });

    expect(res.status).toBe(302);
  });

  test("POST /citas sin titulo debe retornar 400", async () => {
    const res = await request(app)
      .post("/citas")
      .send({ fecha: "2030-01-01", hora: "09:00" });

    expect(res.status).toBe(400);
  });

  test("DELETE /citas/:id debe retornar 200 y luego GET al mismo id retorna 404", async () => {
    (CitaModel.delete as jest.Mock).mockReturnValue(true);
    (CitaModel.findById as jest.Mock).mockImplementation(() => {
      throw new Error("Cita no encontrada");
    });

    const deleteRes = await request(app).delete("/citas/99");
    expect(deleteRes.status).toBe(200);

    const getRes = await request(app).get("/citas/99/editar");
    expect(getRes.status).toBe(404);
  });
});
