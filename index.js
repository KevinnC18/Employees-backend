const express = require('express')
const cors = require('cors')
const db = require('./db')
const app = express()

app.use(cors()) // Solicitudes desde otros origenes
app.use(express.json());

// Ruta para poder obtener todos los empleados
app.get('/empleados', (req, res) => {
    const sql = 'SELECT * FROM empleados';

    db.query(sql, (err, results) => {
        if(err) {
            return res.status(500).json({error: 'Error al obtener los datos de empleados'});
        }
        res.json(results);
    });

});

// Ruta para agregar empleados
app.post('/empleados', (req, res) => {
    const {nombre, edad, pais, cargo, anios} = req.body;
    const sql = 'INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)';

    db.query(sql, [nombre, edad, pais, cargo, anios], (err, result) => {
        if(err) {
            return res.status(500).json({error: 'Error al guardar los datos de empleados'});
        }
        res.json({
            message: 'Empleado guardado correctamente', 
            id: result.insertId, // El id se genera automaticamente
            nombre,
            edad, 
            pais, 
            cargo,
            anios
        });
    });

});

// Ruta para actualizar un empleado existente
app.put('/empleados/:id', (req, res) => {
    const {id} = req.params;
    const{nombre, edad, pais, cargo, anios} = req.body;

    const sql = 'UPDATE empleados SET nombre = ?, edad = ?, pais = ?, cargo = ?, anios = ? WHERE id = ?';

    db.query(sql, [nombre, edad, pais, cargo, anios, id], (err, result) => {
        if(err) {
            return res.status(500).json({error: 'Error al actualizar los datos del empleado'});
        }
        res.json({message: 'Empleado actualizado correctamente'});
    });

});

// Ruta para eliminar un empleado existente
app.delete('/empleados/:id', (req, res) => {
    const {id} = req.params;

    const sql = 'DELETE FROM empleados WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if(err) {
            return res.status(500).json({error: 'Error al eliminar los datos del empleado'});
        }
        res.json({message: 'Empleado eliminado correctamente'});
    });

});

app.listen(3001, () => {
    console.log('Servidor del backend corriendo correctamente en el puerto 3001');
});