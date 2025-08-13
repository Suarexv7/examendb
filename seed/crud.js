/*se encarga de cargar los libros a la base de datos*/
import fs from 'fs'; // es la que me permite leer archivos
import path from 'path'; // esta muestra la ruta actual
import csv from 'csv-parser';
import { connection_db_pg } from "../config/db.js";
import format from 'pg-format';


export async function seed_db_postgres() {

    const rutaArchivo = path.resolve('data/users.csv');
    const users = []; // Colocar nombre referente a lo que se este manejando

    return new Promise((resolve, reject) => {
        fs.createReadStream('/home/Coder/Documentos/prueba desempeño/custt.csv')
            .pipe(csv())
            .on("data", (fila) => {
                users.push([
                    fila.customer_id,
                    fila.full_name,
                    fila.identification,
                    fila.email,
                    fila.phone
                ]);
            })
            .on('end', async () => {
                try {
                    const sql = format("INSERT INTO users(id_user,full_name,identification,email,phone) VALUES %L", users);
                    const result = await connection_db_pg.query(sql);
                    console.log(`✅ Se insertaron ${result.rowCount} users.`);
                    resolve(); // Termina exitosamente
                } catch (error) {
                    console.error('❌ Error al insertar libros:', error.message);
                    reject(error);
                }
            })
            .on('error', (err) => {
                console.error('❌ Error al leer el archivo CSV de libros:', err.message);
                reject(err);
            });
    });
}
seed_db_postgres()

/*
   Endpoint: Cargar datos desde CSV
*/
app.get('/load-data', async (req, res) => {
  try {
    await loadclients();
    await loadPlataforms();
    await loadInvoices();
    await loadTransactions();
    res.send('✅ Datos cargados correctamente.');
  } catch (err) {
    res.status(500).send(`❌ Error cargando datos: ${err.message}`);
  }
});

/* 
   CRUD Transactions */

// Obtener todas
app.get('/transactions', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM transactions');
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Obtener por ID
app.get('/transactions/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM transactions WHERE transaction_id = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).send('No encontrada');
    res.json(rows[0]);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Crear
app.post('/transactions', async (req, res) => {
  const { transaction_code, transaction_date, amount, status, transaction_type, platform_id, invoice_id } = req.body;
  try {
    await pool.query(
      'INSERT INTO transactions (transaction_code, transaction_date, amount, status, transaction_type, platform_id, invoice_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [transaction_code, transaction_date, amount, status, transaction_type, platform_id, invoice_id]
    );
    res.status(201).send('✅ Transacción creada');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Actualizar
app.put('/transactions/:id', async (req, res) => {
  const { transaction_code, transaction_date, amount, status, transaction_type, platform_id, invoice_id } = req.body;
  try {
    const [result] = await pool.query(
      'UPDATE transactions SET transaction_code=?, transaction_date=?, amount=?, status=?, transaction_type=?, platform_id=?, invoice_id=? WHERE transaction_id=?',
      [transaction_code, transaction_date, amount, status, transaction_type, platform_id, invoice_id, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).send('No encontrada');
    res.send('✅ Transacción actualizada');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Eliminar
app.delete('/transactions/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM transactions WHERE transaction_id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).send('No encontrada');
    res.send('✅ Transacción eliminada');
  } catch (err) {
    res.status(500).send(err.message);
  }
});


/* -------------------
   Servidor
------------------- */
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en http://localhost:${PORT}`);
});
