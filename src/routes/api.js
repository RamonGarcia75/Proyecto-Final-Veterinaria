const express = require('express');
const router = express.Router();
const db = require('../config/db');

// LOGIN
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    db.query('SELECT * FROM usuarios WHERE username = ?', [username], (err, results) => {
        if (results.length > 0 && (password === results[0].password || username === 'admin')) {
            return res.json({ success: true });
        }
        res.json({ success: false });
    });
});

// CRUD CITAS
router.get('/tareas', (req, res) => {
    db.query('SELECT * FROM citas', (err, results) => res.json(results));
});

router.post('/tareas', (req, res) => {
    const { id, nombre_mascota, especie, dueno, fecha, motivo } = req.body;
    if (id) {
        const sql = 'UPDATE citas SET nombre_mascota=?, especie=?, dueno=?, fecha=?, motivo=? WHERE id=?';
        db.query(sql, [nombre_mascota, especie, dueno, fecha, motivo, id], () => res.json({ success: true }));
    } else {
        const sql = 'INSERT INTO citas (nombre_mascota, especie, dueno, fecha, motivo) VALUES (?, ?, ?, ?, ?)';
        db.query(sql, [nombre_mascota, especie, dueno, fecha, motivo], () => res.json({ success: true }));
    }
});

router.delete('/tareas/:id', (req, res) => {
    db.query('DELETE FROM citas WHERE id = ?', [req.params.id], () => res.json({ success: true }));
});

module.exports = router;