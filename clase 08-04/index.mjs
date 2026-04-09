// console.log('hola node');
// vamos a leer un archivo txt
import { log } from 'node:console'
import fsp from 'node:fs/promises'

try{
    const contenido = await fsp.readFile('./texto.txt','utf-8')
    //console.log(contenido.toString())
    console.log(contenido)
}catch(e){
    console.log(e)
}