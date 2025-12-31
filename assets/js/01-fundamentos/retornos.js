function sumar ( a, b ) {
return a + b;
}
// esta sería una forma de sintaxis sin función de flecha, por tener una sola linea se puede quitar el return y {}
// const sumar2 (a,b) {
//return (a+b)
//}

const sumar2 = (a,b) => a+b;

//function getAleatorio(){
//    return Math.random ();
//}

const getAleatorio2 = () => Math.random();

console.log( getAleatorio2() ); 