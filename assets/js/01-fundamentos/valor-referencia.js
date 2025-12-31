//let juan = {nombre: 'juan'};
//let ana = juan;
//ana.nombre = 'ana';


//console.log ({juan, ana}); 
// en consola los dos se van a llamar Ana, porque pasa por referencia
// Objetos = Referencia
// Primitivos = Valor 

//que hacer para modificarlo? Utilizar ... fuera de un argumento para que 
//podamos separar o ROMPER la referencia y de esta manera ponerlos en otro lugar de memoria

let juan = {nombre: 'juan'};
let ana = ({...juan});
ana.nombre = 'ana';

console.log({juan, ana});
