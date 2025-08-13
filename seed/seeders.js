import { cargarLibrosAlaBaseDeDatos } from "./customer.js";
import { cargarPrestamosAlaBaseDeDatos } from "./load_billing.js";
import { cargarUsuarios } from "./load_user.js";

(async () => {
    try {
        console.log('🚀 Iniciando seeders...');

        await cargarUsuarios ()
        await cargarLibrosAlaBaseDeDatos()
        await cargarPrestamosAlaBaseDeDatos()

        console.log('✅ Todos los seeders ejecutados correctamente.');
    } catch (error) {
        console.error('❌ Error ejecutando los seeders:', error.message);
    } finally {
        process.exit();
    }
})()