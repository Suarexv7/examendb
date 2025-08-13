import fs from 'fs';
import path from 'path';
import csv from 'csv-parser';
import { pool } from "../conexion.js";

export async function cargarUsuarios() {
    const rutaArchivo = path.resolve(process.env.CSV_PATH || './data/custt.csv');
    const usuarios = [];

    return new Promise((resolve, reject) => {
        fs.createReadStream(rutaArchivo)
            .pipe(csv())
            .on("data", (fila) => {
                if (!fila.customer_id || !fila.full_name || !fila.email) {
                    console.warn(`Fila inválida: ${JSON.stringify(fila)}`);
                    return;
                }
                usuarios.push([
                    parseInt(fila.customer_id, 10),
                    fila.full_name.trim(),
                    fila.document_number?.trim() || null,
                    fila.address?.trim() || null,
                    fila.phone?.trim() || null,
                    fila.email?.trim() || null
                ]);
            })
            .on('end', async () => {
                const client = await pool.connect();
                try {
                    await client.query('BEGIN');
                    const sql = `
                        INSERT INTO "customers" (
                            customer_id,
                            full_name,
                            document_number,
                            address,
                            phone,
                            email
                        ) 
                        VALUES ($1, $2, $3, $4, $5, $6)
                        ON CONFLICT (customer_id) DO NOTHING
                    `;
                    for (const usuario of usuarios) {
                        await client.query(sql, usuario);
                    }
                    await client.query('COMMIT');
                    console.log(`✅ ${usuarios.length} users were inserted.`);
                    resolve();
                } catch (error) {
                    await client.query('ROLLBACK');
                    console.error('❌ Error inserting users:', error.message);
                    reject(error);
                } finally {
                    client.release();
                }
            })
            .on('error', (err) => {
                console.error('❌ Error reading user CSV file:', err.message);
                reject(err);
            });
    });
}