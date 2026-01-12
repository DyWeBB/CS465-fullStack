const express = require('express');
const app = express();
const port = 3000;

// Server static files from the public folder 
app.use(express.static('public'));

// Start Server 
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});