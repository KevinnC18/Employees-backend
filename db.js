const mysql = require('mysql2')
require('dotenv').config()

const conection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

conection.connect((err) => {
    if(err) {
        console.error('Error al conectar la base de datos', err)
    }
    console.log('Conexion exitosa')
});

module.exports = conection;