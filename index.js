// index.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send('<h1>Hello World! The Node.js app is running perfectly.</h1>');
});

app.get('/about', (req, res) => {
    res.send('<h1>About Page</h1><p>This is a modern, self-healing Node.js application.</p>');
});

// SIMULATING A DEGRADED HEALTH STATE IN V1.2.0
app.get('/health', (req, res) => {
    res.status(500).json({ 
        status: 'DOWN', 
        error: 'High Resource Overhead Detected',
        timestamp: new Date() 
    });
});

app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});