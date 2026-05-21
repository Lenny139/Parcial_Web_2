import dbInstance from "./database";

export interface Cita {
  id: number;
  titulo: string;
  fecha: string;
  hora: string;
  descripcion?: string;
}

type CitaInput = {
  titulo: string;
  fecha: string;
  hora: string;
  descripcion?: string;
};

type CitaUpdate = Partial<CitaInput>;

export class CitaModel {
  private static get db() {
    return dbInstance.getConnection();
  }

  public static findAll(): Cita[] {
    const stmt = this.db.prepare(
      "SELECT id, titulo, fecha, hora, descripcion FROM citas"
    );
    return stmt.all() as Cita[];
  }

  public static findById(id: number): Cita {
    const stmt = this.db.prepare(
      "SELECT id, titulo, fecha, hora, descripcion FROM citas WHERE id = ?"
    );
    const cita = stmt.get(id) as Cita | undefined;

    if (!cita) {
      throw new Error("Cita no encontrada");
    }

    return cita;
  }

  public static create(data: CitaInput): Cita {
    if (!data?.titulo || !data?.fecha || !data?.hora) {
      throw new Error("Datos inválidos");
    }

    const dateTime = new Date(`${data.fecha}T${data.hora}`);
    if (Number.isNaN(dateTime.getTime())) {
      throw new Error("Datos inválidos");
    }

    if (dateTime.getTime() < Date.now()) {
      throw new Error("No se puede registrar una cita en el pasado");
    }

    const stmt = this.db.prepare(
      "INSERT INTO citas (titulo, fecha, hora, descripcion) VALUES (?, ?, ?, ?)"
    );
    const result = stmt.run(
      data.titulo,
      data.fecha,
      data.hora,
      data.descripcion ?? null
    );

    return this.findById(Number(result.lastInsertRowid));
  }

  public static update(id: number, data: CitaUpdate): Cita {
    const current = this.findById(id);
    const updated: Cita = {
      id: current.id,
      titulo: data.titulo ?? current.titulo,
      fecha: data.fecha ?? current.fecha,
      hora: data.hora ?? current.hora,
      descripcion: data.descripcion ?? current.descripcion,
    };

    const stmt = this.db.prepare(
      "UPDATE citas SET titulo = ?, fecha = ?, hora = ?, descripcion = ? WHERE id = ?"
    );
    stmt.run(
      updated.titulo,
      updated.fecha,
      updated.hora,
      updated.descripcion ?? null,
      id
    );

    return this.findById(id);
  }

  public static delete(id: number): boolean {
    const stmt = this.db.prepare("DELETE FROM citas WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  }
}
