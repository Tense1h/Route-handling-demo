// Step 2.1: Import express and create app
const express = require('express');
const app = express();
const PORT = 3000;

// Step 4.1: Logger Middleware - Runs for every request
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Pass control to the next middleware/route handler
});

// Step 2.2: "Hello World" Route - Root path
app.get('/', (req, res) => {
    res.send('Welcome to Route Handling!');
});

// Step 2.3: "About" Route - Returns HTML
app.get('/about', (req, res) => {
    res.send('<h1>About Us</h1><p>This is a route handling demo.</p>');
});

// Step 3.1: Dynamic Route Parameters - Product ID
app.get('/products/:id', (req, res) => {
    const productId = req.params.id;
    res.send(`Viewing Product ID: ${productId}`);
});

// Step 3.2: Query Strings - Search functionality
app.get('/search', (req, res) => {
    const searchTerm = req.query.q || 'nothing';
    res.send(`Searching for: ${searchTerm}`);
});

// Step 5.1: Catch-All Route for 404 - Must be at the END
app.use((req, res) => {
    res.status(404).send('Page Not Found');
});

// Step 2.1: Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});