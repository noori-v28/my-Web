const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files from NV-LUXURY directory

// Mock database
let products = [
  { id: 1, name: 'Luxury Watch', price: 5000, category: 'Accessories', image: 'assets/images/watch.jpg', description: 'Elegant timepiece' },
  { id: 2, name: 'Designer Bag', price: 3000, category: 'Bags', image: 'assets/images/bag.jpg', description: 'Premium leather bag' },
  { id: 3, name: 'Silk Scarf', price: 800, category: 'Accessories', image: 'assets/images/scarf.jpg', description: 'Luxurious silk' },
  // Add more products
];

let users = [];
let orders = [];

// Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id == req.params.id);
  res.json(product);
});

app.post('/api/users', (req, res) => {
  const user = req.body;
  users.push(user);
  res.json({ message: 'User registered' });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    res.json({ message: 'Login successful', user });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

app.post('/api/forgot-password', (req, res) => {
  const { email } = req.body;
  const user = users.find(u => u.email === email);
  if (user) {
    // In a real application, you would send an email with a reset token
    console.log(`Password reset requested for: ${email}`);
    res.json({ message: 'Password reset link sent to your email' });
  } else {
    res.status(404).json({ message: 'Email not found' });
  }
});

app.post('/api/orders', (req, res) => {
  const order = req.body;
  orders.push(order);
  res.json({ message: 'Order placed', orderId: orders.length });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});