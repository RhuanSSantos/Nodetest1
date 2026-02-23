const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Serve o arquivo index.html quando acessar a raiz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
    console.log(`Aplicação rodando em http://localhost:${port}`);
});