// Controlador: Productos (Inventario)
const { Product, Vendor } = require('../models');

// GET /api/products - Listar todos los productos
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [{ model: Vendor, as: 'vendor', attributes: ['id', 'companyName'] }],
      order: [['id', 'DESC']],
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/products/:id - Obtener un producto por ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Vendor, as: 'vendor', attributes: ['id', 'companyName'] }],
    });
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/products - Crear un nuevo producto
exports.createProduct = async (req, res) => {
  try {
    const { name, category, size, color, costPrice, salePrice, stock, imageUrl, vendorId } = req.body;

    // Validaciones básicas
    if (!name || !category || !size || !color || !costPrice || !salePrice) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    const product = await Product.create({
      name,
      category,
      size,
      color,
      costPrice,
      salePrice,
      stock: stock || 0,
      imageUrl,
      vendorId: vendorId || null,
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/products/:id - Actualizar un producto
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });

    const { name, category, size, color, costPrice, salePrice, stock, imageUrl, vendorId } = req.body;

    Object.assign(product, {
      name: name || product.name,
      category: category || product.category,
      size: size || product.size,
      color: color || product.color,
      costPrice: costPrice || product.costPrice,
      salePrice: salePrice || product.salePrice,
      stock: stock !== undefined ? stock : product.stock,
      imageUrl: imageUrl || product.imageUrl,
      vendorId: vendorId || product.vendorId,
    });

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/products/:id - Eliminar un producto
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });

    await product.destroy();
    res.json({ message: 'Producto eliminado exitosamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
