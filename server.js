// server.js
const express = require('express');   // Import the Express framework
const app = express();                // Create an Express application instance
const PORT = 3000;                    // Port on which the server will listen
 
app.use(express.json());              // Middleware: parses incoming JSON request bodies
 
// ---------- GET Request ----------
// Responds with a simple JSON greeting when the client visits /hello
app.get('/', (req, res) => {
    res.json({ message: 'Hello, World!' });
});
 
// ---------- POST Request ----------
// Reads whatever JSON the client sends and echoes it back
app.post('/echo', (req, res) => {
    const body = req.body;            // req.body is populated by express.json()
    res.json({ received: body });
});
 
// Start listening for incoming connections
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
