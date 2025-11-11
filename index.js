require('dotenv').config();

const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send("Hola mundooo! Jose");
});

// const PORT = 3000;
const PORT = process.env.PORT || 3001;

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));