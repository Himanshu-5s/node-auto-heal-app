// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Main landing page
app.get('/', (req, res) => {
    res.send('<h1>Hello World! The Node.js app is running perfectly.</h1>');
});

// Simple health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'UP', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});