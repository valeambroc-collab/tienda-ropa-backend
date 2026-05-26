// Controlador: Ventas (Punto de Venta - POS)
const { Sale, SaleItem, Product } = require('../models');
const sequelize = require('../config/database');

// POST /api/sales - Crear una nueva venta (con deducción automática de stock)
exports.createSale = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { items, customerName, customerPhone, shippingAddress, municipality, notes } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'La venta debe incluir al menos un artículo' });
    }

    let totalAmount = 0;
    let itemsCount = 0;
    const saleItems = [];

    // Validar disponibilidad de stock y calcular total
    for (const item of items) {
      const product = await Product.findByPk(item.productId, { transaction });
      
      if (!product) {
        await transaction.rollback();
        return res.status(404).json({ error: `Producto ${item.productId} no encontrado` });
      }

      if (product.stock < item.quantity) {
        await transaction.rollback();
        return res.status(400).json({ 
          error: `Stock insuficiente para ${product.name}. Disponible: ${product.stock}` 
        });
      }

      const subtotal = parseFloat(product.salePrice) * item.quantity;
      totalAmount += subtotal;
      itemsCount += item.quantity;

      saleItems.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.salePrice,
        subtotal,
      });

      // Deducir stock
      product.stock -= item.quantity;
      await product.save({ transaction });
    }

    // Crear venta con datos del cliente
    const sale = await Sale.create({
      totalAmount: totalAmount.toFixed(2),
      itemsCount,
      status: 'completed',
      userId: req.session.userId || null,
      customerName: customerName || null,
      customerPhone: customerPhone || null,
      shippingAddress: shippingAddress || null,
      municipality: municipality || null,
      notes: notes || null,
    }, { transaction });

    // Crear items de venta
    for (const item of saleItems) {
      await SaleItem.create({
        saleId: sale.id,
        ...item,
      }, { transaction });
    }

    await transaction.commit();

    // Retornar venta con items incluido
    const completeSale = await Sale.findByPk(sale.id, {
      include: [{ 
        model: SaleItem, 
        as: 'items',
        include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'salePrice'] }]
      }],
    });

    res.status(201).json(completeSale);
  } catch (err) {
    await transaction.rollback();
    res.status(500).json({ error: err.message });
  }
};

// GET /api/sales - Obtener historial de ventas
exports.getAllSales = async (req, res) => {
  try {
    const sales = await Sale.findAll({
      include: [
        { 
          model: SaleItem, 
          as: 'items',
          include: [{ model: Product, as: 'product', attributes: ['id', 'name', 'salePrice'] }]
        },
        {
          model: require('../models').User,
          as: 'customer',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(sales);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/sales/:id - Obtener detalles de una venta
exports.getSaleById = async (req, res) => {
  try {
    const sale = await Sale.findByPk(req.params.id, {
      include: [{ 
        model: SaleItem, 
        as: 'items',
        include: [{ model: Product, as: 'product' }]
      }],
    });
    if (!sale) return res.status(404).json({ error: 'Venta no encontrada' });
    res.json(sale);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
