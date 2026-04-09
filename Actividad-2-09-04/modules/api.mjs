// 9.a
export async function obtenerDatos(url) {
    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();
        
        
        return datos.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email
        }));
    } catch (error) {
        throw new Error("Error al pedir datos: " + error.message);
    }
}