// controlador para paciente
import { predioModel } from "../models/predioModel.js";

export const getPredios = async (req, res) => {
  try {
    const results = await predioModel.findAll();
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Error en el sistema" + error,
    });
  }
};

export const getPrediosId = async (req, res) => {
  try {
    const results = await predioModel.findById(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Error al buscar predio por ID" + error,
    });
  }
};

export const createPredio = async (req, res) => {
  const {
    NumeroPredio,
    descripcionPredio,
    area,
    direccion,
    estatus,
    fotografia,
    observaciones,
    evaluoCatastral,
  } = req.body;

  if (
    !NumeroPredio ||
    !descripcionPredio ||
    !area ||
    !direccion ||
    !estatus ||
    !fotografia ||
    !observaciones ||
    !evaluoCatastral
  ) {
    return res.status(400).json({
      error: "Todos los campos obligatorios deben ser enviados",
    });
  }

  try {
    const data = {
      NumeroPredio,
      descripcionPredio,
      area,
      direccion,
      estatus,
      fotografia,
      observaciones,
      evaluoCatastral,
    };

    const results = await predioModel.create(data);

    return res.status(201).json({
      message: "predio creado correctamente",
      results,
    });
  } catch (error) {
    return res.status(500).json({
      error: "Ocurrió un error al insertar predio",
    });
  }
};

export const deletepredio = async (req, res) => {
  try {
    const results = await predioModel.delete(req.params.id);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar predio" + error,
    });
  }
};

export const updatepredio = async (req, res) => {
  try {
    const results = await predioModel.update(req.params.id, req.body);
    res.json({ results });
  } catch (error) {
    res.status(500).json({
      error: "Ocurrió un error al actualizar predio" + error,
    });
  }
};
