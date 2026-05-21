import { CitaModel } from "../cita-model";

jest.mock("../database", () => {
  const run = jest.fn();
  const get = jest.fn();
  const all = jest.fn();
  const prepare = jest.fn(() => ({ run, get, all }));

  return {
    __esModule: true,
    default: {
      getConnection: () => ({ prepare }),
    },
    __mocks: {
      run,
      get,
      all,
      prepare,
    },
  };
});

type DbMocks = {
  run: jest.Mock;
  get: jest.Mock;
  all: jest.Mock;
  prepare: jest.Mock;
};

const getDbMocks = (): DbMocks => {
  const dbModule = require("../database");
  return dbModule.__mocks as DbMocks;
};

describe("CitaModel", () => {
  beforeEach(() => {
    const { run, get, all, prepare } = getDbMocks();
    run.mockReset();
    get.mockReset();
    all.mockReset();
    prepare.mockClear();
  });

  test("create() debe retornar la cita creada con datos validos", () => {
    const { get, run } = getDbMocks();
    const futureDate = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    const cita = {
      id: 1,
      titulo: "Consulta",
      fecha: futureDate,
      hora: "10:30",
      descripcion: "Control",
    };

    run.mockReturnValue({ lastInsertRowid: 1 });
    get.mockReturnValue(cita);

    const result = CitaModel.create({
      titulo: cita.titulo,
      fecha: cita.fecha,
      hora: cita.hora,
      descripcion: cita.descripcion,
    });

    expect(result).toEqual(
      expect.objectContaining({
        id: 1,
        titulo: cita.titulo,
        fecha: cita.fecha,
        hora: cita.hora,
      })
    );
  });

  test("create() debe lanzar error si la fecha es del pasado", () => {
    const pastDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    expect(() =>
      CitaModel.create({
        titulo: "Consulta",
        fecha: pastDate,
        hora: "09:00",
      })
    ).toThrow("No se puede registrar una cita en el pasado");
  });

  test("findById() debe retornar la cita correcta con id existente", () => {
    const { get } = getDbMocks();
    const cita = {
      id: 7,
      titulo: "Revision",
      fecha: "2030-05-01",
      hora: "14:00",
      descripcion: null,
    };

    get.mockReturnValue(cita);

    const result = CitaModel.findById(7);

    expect(result.id).toBe(7);
  });

  test("findById() debe lanzar error si el id no existe", () => {
    const { get } = getDbMocks();
    get.mockReturnValue(undefined);

    expect(() => CitaModel.findById(999)).toThrow("Cita no encontrada");
  });

  test("update() debe reflejar los campos modificados", () => {
    const { get, run } = getDbMocks();
    const citaExistente = {
      id: 2,
      titulo: "Control",
      fecha: "2030-01-01",
      hora: "08:00",
      descripcion: "Inicial",
    };
    const citaActualizada = {
      ...citaExistente,
      hora: "09:30",
    };

    run.mockReturnValue({ changes: 1 });
    get.mockReturnValueOnce(citaExistente).mockReturnValueOnce(citaActualizada);

    const result = CitaModel.update(2, { hora: "09:30" });

    expect(result.hora).toBe("09:30");
  });

  test("delete() debe retornar true al eliminar un registro", () => {
    const { run } = getDbMocks();
    run.mockReturnValue({ changes: 1 });

    const result = CitaModel.delete(1);

    expect(result).toBe(true);
  });
});
