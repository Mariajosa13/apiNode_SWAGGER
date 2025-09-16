
const Proveedor = require("../models/proveedorModel");

exports.getProveedores = async (req, res) => {
  try {
    const proveedores = await Proveedor.findAll(); 
    res.json(proveedores);
  } catch (error) {
    console.error("Error obteniendo proveedores:", error);
    res.status(500).send("Error obteniendo proveedores");
  }
};

exports.getProveedorById = async (req, res) => {
  const proveedorId = req.params.id;
  try {
    const proveedor = await Proveedor.findByPk(proveedorId); 
    if (!proveedor) {
      return res.status(404).send("Proveedor no encontrado");
    }
    res.json(proveedor);
  } catch (error) {
    console.error("Error obteniendo proveedor:", error);
    res.status(500).send("Error obteniendo proveedor");
  }
};

exports.createProveedor = async (req, res) => {
  const { nombre, email, telefono, direccion } = req.body;
  if (!nombre || !email || !telefono || !direccion) {
    return res.status(400).send("Nombre, email, telefono y direccion son obligatorios");
  }
  try {
    const newProveedor = await Proveedor.create({ nombre, email, telefono, direccion }); // Usa create() de Sequelize
    res.status(201).json(newProveedor);
  } catch (error) {
    console.error("Error creando proveedor:", error);
    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).send("El email ya está registrado");
    }
    res.status(500).send("Error creando proveedor");
  }
};

exports.updateProveedor = async (req, res) => {
  const proveedorId = req.params.id;
  const { nombre, email, telefono, direccion } = req.body;
  if (!nombre || !email || !telefono || !direccion) {
    return res.status(400).send("Nombre, email, telefono y direccion son obligatorios");
  }
  try {
    const proveedor = await Proveedor.findByPk(proveedorId);
    if (!proveedor) {
      return res.status(404).send("Proveedor no encontrado");
    }
    await proveedor.update({ nombre, email, telefono, direccion });
    res.json({ message: "Proveedor actualizado correctamente" });
  } catch (error) {
    console.error("Error actualizando proveedor:", error);
    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).send("El email ya está registrado");
    }
    res.status(500).send("Error actualizando proveedor");
  }
};

exports.deleteProveedor = async (req, res) => {
  const proveedorId = req.params.id;
  try {
    const proveedor = await Proveedor.findByPk(proveedorId);
    if (!proveedor) {
      return res.status(404).send("Proveedor no encontrado");
    }
    await proveedor.destroy();
    res.json({ message: "Proveedor eliminado correctamente" });
  } catch (error) {
    console.error("Error eliminando proveedor:", error);
    res.status(500).send("Error eliminando proveedor");
  }
};