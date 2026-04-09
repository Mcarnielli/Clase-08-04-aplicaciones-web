import fs from 'node:fs/promises';

// Función para escribir
export async function guardarArchivo(ruta, datos) {
    try {
        await fs.writeFile(ruta, JSON.stringify(datos, null, 2));
        console.log("Archivo guardado con éxito.");
    } catch (error) {
        throw new Error("Error al escribir el archivo: " + error.message);
    }
}

// Función para leer
export async function leerArchivo(ruta) {
    try {
        const contenido = await fs.readFile(ruta, 'utf-8');
        return JSON.parse(contenido);
    } catch (error) {
        throw new Error("Error al leer el archivo: " + error.message);
    }
}