import fs from'fs';
import csv from'csv-parser';
import { pool } from '../conexion.js';

async function loadCustomers() {
  await pool.connect();

  const results = [];

  fs.createReadStream('/home/Coder/Documentos/prueba desempeño/custt.csv')
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        for (const row of results) {
          await pool.query(
            `INSERT INTO customers(full_name, document_number, address, phone, email)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (document_number) DO NOTHING`,
            [row.full_name, row.document_number, row.address, row.phone, row.email]
          );
        }
        console.log('Carga completa');
      } catch (err) {
        console.error('Error de los datos:', err);
      } finally {
        await pool.end();
      }
    });
}

loadCustomers();

const facturasPendientes = async () => {
  try {
    const resultado = await pool.query(`
      SELECT 
        c.full_name as nombre, 
        SUM(t.transaction_amount) AS total_pagado
      FROM 
          transactions t
      JOIN 
          invoices i ON t.invoice_id = i.invoice_id
      JOIN 
          customers c ON i.customer_id = c.customer_id
      WHERE 
          t.transaction_status = 'Completada'
      GROUP BY 
          c.full_name
      ORDER BY 
          total_pagado DESC
    `);
    console.log(resultado.rows);
  } catch (error) {
    console.error(error);
  }
};

facturasPendientes();

// Facturas pendientes con información de cliente y transacción asociada

const Facturas_información = async () => {
  try {
    const resultado = await pool.query(`

SELECT 
    c.full_name, 
    i.invoice_id, 
    i.billing_period, 
    t.transaction_status, 
    t.transaction_amount
FROM 
    transactions t
JOIN 
    invoices i ON t.invoice_id = i.invoice_id
JOIN 
    customers c ON i.customer_id = c.customer_id
WHERE 
    t.transaction_status != 'Completada'
ORDER BY 
    i.invoice_id;
    `);
    console.log(resultado.rows);
  } catch (error) {
    console.error(error);
  }
};

Facturas_información();