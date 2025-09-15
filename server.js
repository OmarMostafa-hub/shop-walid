import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🟢 رابط الاتصال بـ MongoDB Atlas
// عدّل الباسورد مكان <YOUR_PASSWORD>
const uri = "mongodb+srv://Omar2011:<YOUR_PASSWORD>@cluster0.ocx0joi.mongodb.net/shop?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB Atlas"))
.catch((err) => console.error("❌ Error connecting to MongoDB:", err));

// 🟢 مخطط المنتجات
const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  image: String,
});

const Product = mongoose.model("Product", productSchema);

// 🟢 مخطط الطلبات
const orderSchema = new mongoose.Schema({
  customerName: String,
  customerAddress: String,
  cart: Array,
  total: Number,
});

const Order = mongoose.model("Order", orderSchema);

// 📦 API: عرض المنتجات
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ➕ API: إضافة منتج جديد
app.post("/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    res.json(newProduct);
  } catch (error) {
    res.status(500).json({ error: "Failed to add product" });
  }
});

// 🛍️ API: إضافة طلب جديد
app.post("/orders", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.json(newOrder);
  } catch (error) {
    res.status(500).json({ error: "Failed to create order" });
  }
});

// 📋 API: عرض الطلبات
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// 🟢 تشغيل السيرفر
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
