// Controlador: Proveedores
const { Vendor } = require('../models');

// GET /api/vendors - Listar todos los proveedores
exports.getAllVendors = async (req, res) => {
  try {
    const vendors = await Vendor.findAll({
      order: [['id', 'DESC']],
    });
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/vendors/:id - Obtener un proveedor por ID
exports.getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) return res.status(404).json({ error: 'Proveedor no encontrado' });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/vendors - Crear un nuevo proveedor
exports.createVendor = async (req, res) => {
  try {
    const { companyName, contactName, phone, email, category } = req.body;

    // Validaciones básicas
    if (!companyName || !contactName || !phone || !email || !category) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    const vendor = await Vendor.create({
      companyName,
      contactName,
      phone,
      email,
      category,
    });

    res.status(201).json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/vendors/:id - Actualizar un proveedor
exports.updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) return res.status(404).json({ error: 'Proveedor no encontrado' });

    const { companyName, contactName, phone, email, category } = req.body;

    Object.assign(vendor, {
      companyName: companyName || vendor.companyName,
      contactName: contactName || vendor.contactName,
      phone: phone || vendor.phone,
      email: email || vendor.email,
      category: category || vendor.category,
    });

    await vendor.save();
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/vendors/:id - Eliminar un proveedor
exports.deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByPk(req.params.id);
    if (!vendor) return res.status(404).json({ error: 'Proveedor no encontrado' });

    await vendor.destroy();
    res.json({ message: 'Proveedor eliminado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
