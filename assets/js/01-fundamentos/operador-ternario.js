
//dias de la semana abrimos a las 11, 
// pero los fines de semana abrimos a las 9
// entra a un sitio web, para consultar si estas abierto hoy...

const dia = 1; //0 domingo, 1 lunes, etc...
const horaActual = 10;

let horaApertura;
let mensaje; //esta abierto, cerrado, hoy abrimos a las x horas

//hacemos como lo sabemos
//if (dia === 0 || dia === 6) {
//otra manera de resumirlo
//if ( [0,6].includes(dia)) {
  //  console.log('fin de semana');
    //horaApertura = 9;
//} else {
  //  console.log ('dia de la semana');
    //horaApertura = 11;
//}
//OPERACION TERNARIA
horaApertura = ( [0,6].includes (dia)) ? 9 : 11;
//llamando a el argumento, dias, .includes para ver lo que existe dentro del arrray, dia, hora de apertura si, o retornar : 11

//if ( horaActual >= horaApertura ) {
  //  mensaje = 'esta abierto';
//} else {
  //  mensaje = `esta cerrado, hoy abrimos a las ${horaApertura}`;
//}

//OPERACION TERNARIA PARA MENSAJE
mensaje = ([9,11].includes (horaActual)) ? `esta abierto` : `esta cerrado, hoy abrimos a las ${horaApertura}`;

console.log({horaApertura, mensaje});

