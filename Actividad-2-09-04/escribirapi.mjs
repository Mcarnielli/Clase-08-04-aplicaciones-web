import fs from 'node:fs/promises';
import path from 'node:path';


export async function buscarYGuardarUsuarios() {
    const url = 'https://api.escuelajs.co/api/v1/users';
    const ruta = path.join(process.cwd(), 'usuarios.json');

    try {
        const respuesta = await fetch(url);
        const datosCompletos = await respuesta.json();

        
        const datosCortos = datosCompletos.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email
        }));

        
        await fs.writeFile(ruta, JSON.stringify(datosCortos, null, 2));
        console.log("-> Datos guardados correctamente en usuarios.json");
        
    } catch (error) {
        console.log("Error al escribir:", error.message);
    }
}