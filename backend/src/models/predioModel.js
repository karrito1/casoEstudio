// capa modelo para el modulo de paciente

import { conx } from "./baseDatos.js";

const db = conx.promise();

export const predioModel = {
  findAll: async () => {
    const sql = "SELECT * FROM predios ORDER BY evaluoCatastral";
    const [rows] = await db.query(sql);
    return rows;
  },

  findById: async (id) => {
    const sql = "SELECT * FROM predios WHERE NumeroPredio = ?";
    const [rows] = await db.query(sql, [id]);
    return rows;
  },

  create: async (data) => {
    const sql = "INSERT INTO predios SET ?";
    const [result] = await db.query(sql, [data]);
    return result;
  },

  delete: async (id) => {
    const sql = "delete  from predios WHERE NumeroPredio = ?";
    const [result] = await db.query(sql, [id]);
    return result;
  },

  update: async (id, data) => {
    const sql = "UPDATE predios SET ? WHERE NumeroPredio = ?";
    const [result] = await db.query(sql, [data, id]);
    return result;
  },
};
