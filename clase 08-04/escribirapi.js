import fsp from 'node:fs/promises'
import path from 'node:path'
import { json } from 'node:stream/consumers'


try{
    //hacer una peticion con fetch -> con promesas
    const respuesta = await fetch('https://69cbcb780b417a19e07b42c1.mockapi.io/api/v1/Productos')
    //extraemos del cuerpo de la peticion los datos
    const productos = await respuesta.json() //<--- transforma el cuerpo "cadenas de texto" a un arreglo de JS
    
    //creamos la ruta
    //const ruta = path.join('.','api.txt')
    //const ruta = path.join('./api.txt')
    const ruta = path.join('./api.json')
    //guardar datos
    const contenido = JSON.stringify(productos, null, 4) // <-- pasa de js a texto (JSON) 
    await fsp.writeFile(ruta, contenido)
    //await fsp.writeFile(ruta, contenido, 'a')
    //await fsp.writeFile(ruta, contenido, {flag:'a'})
    
    //*Leer el contenido del archivo api.json 
    //imprimir por consola

    //console.log(productos)
}catch(e){
    console.log(e)
}