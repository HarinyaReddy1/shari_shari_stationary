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
        name: "Pentonic 0.7 mm Ball Pen Blister Pack",
        description: "Black Body | Blue Ink | Set of 10 Pens x 1 Packs",
        price: 100.00,
        image: "https://m.media-amazon.com/images/I/61xCemGudPS._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id: 2,
        name: "Fevicryl 10 Shade Acrylic Color Kit",
        description: "The Fevicryl Acrylic Sunflower Kit comprises of vibrant painting colors and refined shades that work across a wide variety of mediums. Apply these paints to various surfaces like wood, canvas, leather, terracotta and even fabrics.",
        price: 249.00,
        image: "https://kundantraders.co.in/cdn/shop/files/Fevicryl10ShadeAcrylicColorKit_2_540x.jpg?v=1726663284"
    },
    {
        id: 3,
        name: "Camel Wax Crayons - Jumbo, 12 Shades, 1 pc (Get 1 Glitter Free)",
        description: "Camlin Wax Crayons - Jumbo, 12 Shades + 1 Glitter Free 1 pc. Camlin Wax Crayons Jumbo opens doors of imagination for your child. Besides developing motor skills, colour recognition abilities and hand-eye coordination, our crayons also allow your child to explore new colourful possibilities. Made of special non-toxic materials, our crayons are child-safe and conform to international safety standard EN 71-3.",
        price: 58.00,
        image: "https://www.bbassets.com/media/uploads/p/xl/40072702_3-camlin-wax-crayons-jumbo-12-shades-1-glitter-free.jpg"
    },
    {
        id: 4,
        name: "Pidilite Fevistik Super Glue Stick",
        description: "Fevistik is a super convenient format that makes pasting a non-messy, non-staining job. Hassle-free and easy to use, Fevistick made sticking clean and convenient through its innovative rotary gluestick form.",
        price: 15.00,
        image: "https://www.quickpantry.in/cdn/shop/products/pidilite-fevistik-super-glue-stick-quick-pantry-2.jpg?v=1710538650"
    },
    {
        id: 5,
        name: "DOMS FIXY FIX GLUE STICK 8GM",
        description: "A non-toxic white adhesive glue in a stick form. It is safe to use for children and can be used on paper, cardboard and craft materials.",
        price: 86.00,
        image: "https://www.domsindia.com/cdn/shop/products/1_cd8ef20b-768d-4339-be24-72a1f1a226ff_540x.webp?v=1731879278"
    },
    {
        id: 6,
        name: "Haldiram's Premium Sweets Box",
        description: "Assorted traditional Indian sweets including Kaju Katli, Ladoo, and Barfi.",
        price: 650.00,
        image: "https://kavithaenterprises.in/cdn/shop/files/WhatsAppImage2024-07-26at17.17.55_1.jpg?v=1721995874&width=990"
    },
    {
        id: 7,
        name: "Glue Gun Stick",
        description: "High-quality material: will hot melt adhesive stick is made from safety eva, sbs, wax, eco-friendly material, non toxic smell, do no harm to our body. Clean & Clear: strong adhesive holds in extra white clear",
        price: 85.00,
        image: "https://images.unsplash.com/photo-1608248593842-8021c6a1e35d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Scotch Multi-Purpose Scissor Stainless Steel 6 Inch",
        description: "The Scotch Multi-Purpose Scissor, with a 6-inch (15.24 cm) length, is designed for precision cutting in a wide range of tasks. Made from high-quality stainless steel, these scissors deliver sharp, clean cuts through paper, fabric, cardboard, and other everyday materials. The vibrant red soft grip handles provide exceptional comfort and control, reducing hand fatigue during extended use.",
        price: 280.00,
        image: "https://static1.industrybuying.com/products/office-supplies/scissors/OFF.SCI.332893606_1747109908716.webp"
    },
    {
        id: 9,
        name: "GORILLA Scissor Medium Size GS-17 | Stainless Steel, for Paper and School Craft",
        description: "Extra Sharp Stainless Steel Blades Cuts cleanly through felt, fabric, etc.Rubber grip inner side of handleSmooth open & close action Ideal for Office, School, Home, etc.",
        price: 85.00,
        image: "https://www.shaanstationery.com/image/cachewebp/catalog/icc/gorilla-scissor-gs-17-pack-group-1000x1000.webp"
    },
    {
        id: 10,
        name: "Premium Stapler with 1000 Staples",
        description: "Durable mechanism for consistent stapling. Effortless operation and comfortable grip. Built-in staple remover at the base. Includes 1000 high-quality staples. Ideal for home, office, and school use.",
        price: 143.00,
        image: "https://media.istockphoto.com/id/1172144762/photo/office-stappler-isolated-over-white.jpg?s=612x612&w=0&k=20&c=46aAvJMkVSerX3FsmrEwwN4v6MhZat7KR0Zt2NCg-qk="
    },
    {
        id: 11,
        name: "AMB Mini stappler Mini Mini Mini Stapler with pin set (Set of 1, Multicolor)",
        description: "Durable mechanism for consistent stapling. Effortless operation and comfortable grip. Built-in staple remover at the base. Includes 1000 high-quality staples. Ideal for home, office, and school use.",
        price: 85.00,
        image: "https://rukminim2.flixcart.com/image/1492/1492/xif0q/stapler-pin-remover/h/6/s/unicorn-color-portable-mini-stapler-with-staple-pins-set-500-original-imah7vfw8m3ywnad.jpeg?q=90"
    },
    {
        id: 12,
        name: "Kangaro FP-20 Paper Punch",
        description: "Durable mechanism for consistent punching. Effortless operation and comfortable grip.Ideal for home, office, and school use.",
        price: 143.00,
        image: "https://m.media-amazon.com/images/I/811DvhLhR5L._SX522_.jpg"
    },
];

// Users Database (In-Memory)
let users = []; // Array of { email, password, orders: [] }

// API Endpoints
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }

    let user = users.find(u => u.email === email);

    if (!user) {
        // Auto-register
        user = { email, password, orders: [] };
        users.push(user);
        console.log(`New User Registered: ${email}`);
    } else if (user.password !== password) {
        return res.status(401).json({ error: 'Invalid password' });
    }

    console.log(`User Logged In: ${email}`);
    res.json({ success: true, user: { email: user.email, orders: user.orders } });
});

app.get('/api/users', (req, res) => {
    // Return all users (hiding passwords)
    const safeUsers = users.map(u => ({ email: u.email, orders: u.orders }));
    res.json(safeUsers);
});

// API Endpoints
app.get('/api/products', (req, res) => {
    res.json(products);
});

app.post('/api/checkout', (req, res) => {
    const { items, customer, userEmail } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ error: 'Cart is empty' });
    }

    if (!customer || !customer.name || !customer.email || !customer.address) {
        return res.status(400).json({ error: 'Incomplete customer information' });
    }

    // Simulate order processing
    const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const orderRecord = { orderId, date: new Date().toISOString(), total, items: items.length };

    // If logged in, save to user's order history
    if (userEmail) {
        const user = users.find(u => u.email === userEmail);
        if (user) {
            user.orders.push(orderRecord);
        }
    }

    console.log(`New Order Received: ${orderId}`);
    console.log(`Customer: ${customer.name} (${customer.email})`);
    console.log(`Total: ₹${total.toFixed(2)}`);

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
