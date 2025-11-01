const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/productsDB');

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String
});

const Product = mongoose.model('Product', productSchema);

app.post('/products', async (req, res) => {
  const { name, price, description } = req.body;
  const product = new Product({ name, price, description });
  const saved = await product.save();
  res.json(saved);
});

app.get('/products', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.put('/products/:id', async (req, res) => {
  const { name, price, description } = req.body;
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    { name, price, description },
    { new: true }
  );
  res.json(updated);
});

app.delete('/products/:id', async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted successfully' });
});

app.listen(3000);
