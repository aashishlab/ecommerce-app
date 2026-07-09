const express = require('express');
const Product = require('../models/Product');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.get('/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

router.post('/', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, description, price, image, countInStock } = req.body;
  const product = await Product.create({ name, description, price, image, countInStock });
  res.status(201).json(product);
});

router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { name, description, price, image, countInStock } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price ?? product.price;
  product.image = image || product.image;
  product.countInStock = countInStock ?? product.countInStock;
  await product.save();

  res.json(product);
});

router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  await product.remove();
  res.json({ message: 'Product removed' });
});

module.exports = router;
