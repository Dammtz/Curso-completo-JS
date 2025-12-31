//esto se puede hacer como alternativa para el if y else y poder acortar el codigo
//dia = 3
//const diasLetras = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado']
//console.log (diasLetras[dia]); 

//LOGICA BOOLEANA

const regresaTrue = () => {
console.log ('regresa true');
    return true;
}

const regresaFalse = () => {
    console.log ('regresa false');
        return false;
}
console.warn('not o la negación');
console.log(true);

console.warn('and'); //true si todas los valores son verdaderos
console.log(true && true); //true, porque son iguales
console.log(true && false); //false porque no son iguales
console.log(true && !false); //true ya que estamos poniendo la ! negacion

console.log('======');
console.log (regresaFalse() && regresaTrue()); //false
console.log (regresaTre() && regresaFalse()); //false 
//es poderoso ver en JavaScript cuando queremos ejecutar funciones de manera condicional

console.warn('OR'); //true
console.log(true || false); //true 
console.log(false || false); //false porque no hay ni 1 verdadero
console.log (regresaTre() && regresaFalse()); //true ya no hace falta que lea lo demas