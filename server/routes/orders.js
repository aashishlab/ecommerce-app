const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  const { orderItems } = req.body;
  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  const items = orderItems.map(item => ({
    product: item.product,
    name: item.name,
    qty: item.qty,
    price: item.price,
  }));
  const totalPrice = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  const order = await Order.create({ user: req.user._id, orderItems: items, totalPrice });

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (product) {
      product.countInStock = Math.max(0, product.countInStock - item.qty);
      await product.save();
    }
  }

  res.status(201).json(order);
});

router.get('/', authMiddleware, async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('orderItems.product');
  res.json(orders);
});

router.get('/all', authMiddleware, adminMiddleware, async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').populate('orderItems.product');
  res.json(orders);
});

router.put('/:id/status', authMiddleware, adminMiddleware, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.status = req.body.status || order.status;
  await order.save();
  res.json(order);
});

module.exports = router;
