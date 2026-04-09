import path from 'node:path';
import { obtenerDatos } from './modules/api.mjs';
import { guardarArchivo, leerArchivo } from './modules/files.mjs';

async function ejecutarTareaFinal() {
    const urlApi = 'https://api.escuelajs.co/api/v1/users';
    
    
    const rutaDelJson = path.join(process.cwd(), 'usuarios_final.json');

    try {
        console.log("--- INICIANDO PROYECTO REFACTORIZADO ---");

        
        console.log("Pidiendo datos a la API...");
        const datosLimpios = await obtenerDatos(urlApi);

      
        console.log("Guardando información en el archivo local...");
        await guardarArchivo(rutaDelJson, datosLimpios);

        
        console.log("Leyendo archivo para verificar...");
        const resultado = await leerArchivo(rutaDelJson);

        console.log("-");
        console.table(resultado); 
        console.log("--- ACTIVIDAD FINALIZADA CON ÉXITO ---");

    } catch (error) {
        
        console.error("Error:", error.message);
    }
}


ejecutarTareaFinal();