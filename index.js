// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Hello World! The Node.js app is running perfectly.</h1>');
});

// NEW FEATURE ADDED IN V1.1.0
app.get('/about', (req, res) => {
    res.send('<h1>About Page</h1><p>This is a modern, self-healing Node.js application.</p>');
});

app.get('/health', (req, res) => {
    res.json({ status: 'UP', timestamp: new Date() });
});

app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});