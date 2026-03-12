
//***************** ejemplo modulo interno  */
/*
import fs from 'fs';

// Crear y escribir Escribir un archivo
fs.writeFileSync('archivo.txt', 'Hola, este es un archivo de texto.');
console.log('Archivo creado exitosamente.');

// Leer un archivo
const contenido = fs.readFileSync('archivo.txt', 'utf-8');
console.log('Contenido del archivo:', contenido);
*/
/****************************************************/

/***************** ejemplo modulo externo  */

/*
import cowsay from 'cowsay';

const mensaje = cowsay.say({
    text: 'Hola, soy una vaca que habla!',
    e: 'oO',
    T: 'U '
});
console.log(mensaje);
*/



/****************** Modulo custom*/
import saludar from './saludo.js';
const mensaje = saludar('Jesica');
console.log(mensaje);