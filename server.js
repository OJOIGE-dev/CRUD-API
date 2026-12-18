
import express from "express";
const app = express();
const PORT = 3000;

// 1. Products storage
const products = [
    {
        id: 1,
        name: "Laptop",
        price: 250000,
        manufacturer: "Dell",
        color: "Silver"
    },
    {
        id: 2,
        name: "Phone",
        price: 150000,
        manufacturer: "Samsung",
        color: "Black" 

    },
    {
        id: 3,
        name: "Headphones",
        price: 25000,
        manufacturer: "Sony",
        color: "White"
    
    },
    {
        id: 4,
        name: "Smartwatch",
        price: 50000,
        manufacturer: "Apple",
        color: "Space Gray"
    } 
];


// 2. Middleware
app.use(express.json());

// 3. Home route
app.get("/", (req, res) => {
    res.send("Welcome to our Product API");
});

// 4. Get all products
app.get("/products", (req, res) => {
    res.json(products);
});

// 5. Get product by ID
app.get("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    res.json(product);
});

// 6. Create a new product
app.post("/products", (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };

    products.push(newProduct);
    res.status(201).json(newProduct);
});

// 7. Update a product
app.put("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const product = products.find(item => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }
    product.name = req.body.name;
    product.price = req.body.price;
    res.json(product);
});


// 8. Delete a product
app.delete("/products/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = products.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(index, 1);
    res.json({
        message: "Product deleted successfully"
    });
});

// 9. Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
