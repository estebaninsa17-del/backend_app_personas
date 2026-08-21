const pool = require('../config/db');

// Traduce un error de Postgres (clave duplicada = codigo 23505) a un mensaje claro
function traducirErrorPostgres(error) {
  if (error.code === '23505') {
    if (error.constraint && error.constraint.includes('identificacion')) {
      return { campo: 'identificacion', mensaje: 'Ya existe una persona con esa identificacion.' };
    }
    if (error.constraint && error.constraint.includes('email')) {
      return { campo: 'email', mensaje: 'Ya existe una persona con ese email.' };
    }
    return { campo: null, mensaje: 'Registro duplicado.' };
  }
  return null;
}

// GET /api/personas
async function listar(req, res) {
  try {
    const { rows } = await pool.query(
      'SELECT id, identificacion, nombre, apellido, email, telefono, direccion FROM persona ORDER BY id DESC'
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al listar personas.' });
  }
}

// GET /api/personas/:id
async function obtener(req, res) {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      'SELECT id, identificacion, nombre, apellido, email, telefono, direccion FROM persona WHERE id = $1',
      [id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Persona no encontrada.' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al obtener la persona.' });
  }
}

// POST /api/personas
async function crear(req, res) {
  try {
    const { identificacion, nombre, apellido, email, telefono, direccion } = req.body;

    if (!identificacion || !nombre || !apellido || !email) {
      return res.status(400).json({
        mensaje: 'identificacion, nombre, apellido y email son obligatorios.',
      });
    }

    const { rows } = await pool.query(
      `INSERT INTO persona (identificacion, nombre, apellido, email, telefono, direccion)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [identificacion, nombre, apellido, email, telefono || null, direccion || null]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    const errorTraducido = traducirErrorPostgres(error);
    if (errorTraducido) {
      return res.status(409).json(errorTraducido);
    }
    console.error(error);
    res.status(500).json({ mensaje: 'Error al crear la persona.' });
  }
}

// PUT /api/personas/:id
async function actualizar(req, res) {
  try {
    const { id } = req.params;
    const { identificacion, nombre, apellido, email, telefono, direccion } = req.body;

    if (!identificacion || !nombre || !apellido || !email) {
      return res.status(400).json({
        mensaje: 'identificacion, nombre, apellido y email son obligatorios.',
      });
    }

    const { rows } = await pool.query(
      `UPDATE persona
       SET identificacion = $1, nombre = $2, apellido = $3, email = $4, telefono = $5, direccion = $6
       WHERE id = $7
       RETURNING *`,
      [identificacion, nombre, apellido, email, telefono || null, direccion || null, id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Persona no encontrada.' });
    }

    res.json(rows[0]);
  } catch (error) {
    const errorTraducido = traducirErrorPostgres(error);
    if (errorTraducido) {
      return res.status(409).json(errorTraducido);
    }
    console.error(error);
    res.status(500).json({ mensaje: 'Error al actualizar la persona.' });
  }
}

// DELETE /api/personas/:id
async function eliminar(req, res) {
  try {
    const { id } = req.params;
    const { rowCount } = await pool.query('DELETE FROM persona WHERE id = $1', [id]);

    if (rowCount === 0) {
      return res.status(404).json({ mensaje: 'Persona no encontrada.' });
    }

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: 'Error al eliminar la persona.' });
  }
}

module.exports = { listar, obtener, crear, actualizar, eliminar };
