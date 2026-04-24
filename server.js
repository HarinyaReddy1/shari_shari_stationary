const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, '/')));

const products = [
    {
        id: 1,
        name: "Lumina Pro Headphones",
        description: "Active noise cancelling wireless headphones with 40-hour battery life and premium spatial audio.",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Aero Smart Watch",
        description: "Track your fitness, heart rate, and stay connected with our sleek, water-resistant smart watch.",
        price: 199.50,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Nova Bluetooth Speaker",
        description: "Compact waterproof speaker delivering room-filling 360° sound and deep bass.",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Zenith Mechanical Keyboard",
        description: "Tactile low-profile mechanical switches with customizable RGB lighting and aluminum frame.",
        price: 149.00,
        image: "https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Apex Wireless Mouse",
        description: "Ultra-lightweight ergonomic mouse with pixel-perfect sensor and 70-hour battery.",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1527814050087-379381547969?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Echo Earbuds",
        description: "True wireless earbuds with adaptive EQ and transparency mode.",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Ultrawide 4K Monitor",
        description: "34-inch curved display with 144Hz refresh rate and stunning color accuracy.",
        price: 499.00,
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Omni Wireless Charger",
        description: "Fast-charging pad for your phone, smartwatch, and earbuds simultaneously.",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        name: "Nexus Smart Hub",
        description: "Control all your smart home devices from one central touchscreen dashboard.",
        price: 199.00,
        image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        name: "Voyager Action Camera",
        description: "Waterproof 5K action camera with advanced image stabilization.",
        price: 249.50,
        image: "https://images.unsplash.com/photo-1564466809058-bf4114d55352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

// API Endpoints
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/checkout', (req, res) => {
    const { items, customer } = req.body;
    
    if (!items || items.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
    }

    if (!customer || !customer.name || !customer.email || !customer.address) {
        return res.status(400).json({ error: 'Incomplete customer information' });
    }

    // Simulate order processing
    const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    console.log(`New Order Received: ${orderId}`);
    console.log(`Customer: ${customer.name} (${customer.email})`);
    console.log(`Total: $${total.toFixed(2)}`);

    res.json({ 
        success: true, 
        message: 'Order processed successfully',
        orderId,
        total 
    });
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
