// esto sería escritura normal nombre: nombre, apellido: apellido, pero podremos sintetizarlo con 1 solo.
 
// function crearPersona ( nombre,apellido ) {
// return {
//        nombre,
//        apellido
//    }
//}

//function flecha

const crearPersona = (nombre, apellido) => ( {nombre, apellido} ); 

const persona = crearPersona ('dam', 'martinez');
console.log(persona); 

