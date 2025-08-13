// import 'dotenv/config';

// connect database postgresql
import { Pool } from "pg";

export const pool = new Pool({
  host: "localhost",    // Dirección del servidor de base de datos (ej: 'localhost', '127.0.0.1' o IP/dominio del servidor)
  user: "victor",        // Usuario de la base de datos (ej: 'postgres')
  password: "SuarezPy**22", // Contraseña del usuario de la base de datos
  database: "pd_victor_suarez_manglar",  // Nombre de la base de datos
  port: "5432",         // Puerto en el que escucha la base de datos (ej: 5432)
  max: 10,              // Numero máximo de clientes en el pool.
});

const testConnection = async () => {
    let connection;
  try {
    connection = await pool.connect();
    console.log("✅ Base de datos PostgresQL conectada correctamente");
  } catch (error) {
    console.error(`❌ Error al conectar la base de datos: ${error.message}`);
  } finally {
    if(connection) connection.release();
  }
};

testConnection();