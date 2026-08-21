const express = require('express');
const cors = require('cors');
const personaRoutes = require('./routes/persona.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Personas activa.' });
});

app.use('/api/personas', personaRoutes);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada.' });
});

module.exports = app;
