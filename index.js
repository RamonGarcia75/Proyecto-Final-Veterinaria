const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
app.use('/api', require('./src/routes/api'));

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Servidor en: http://localhost:${PORT}`);
});