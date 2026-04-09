import fs from 'node:fs/promises';
import path from 'node:path';


export async function leerUsuariosGuardados() {
    const ruta = path.join(process.cwd(), 'usuarios.json');

    try {
        const contenido = await fs.readFile(ruta, 'utf-8');
        const listaFinal = JSON.parse(contenido);

        console.log("-> Mostrando datos desde el archivo local:");
        console.table(listaFinal); 

    } catch (error) {
        console.log("Error al leer:", error.message);
    }
}