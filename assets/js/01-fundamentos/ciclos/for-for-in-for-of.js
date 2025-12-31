
const heroes = ['batman', 'spiderman', 'superman', 'shazam'];

//console.warn('for traditional');
//for ( let i = 0; i < 5; i++ ) {
// console.log (heroes [i]);
//}
//aqui puede salir undefined ya que le estamos poniendo 5 y no tenemos 5 lugares por lo que...

console.warn('for traditional');
for ( let i = 0; i < heroes.length ; i++ ) {
console.log (heroes [i]);
}

console.warn ('for in');
for (let i in heroes) {
    console.log (heroes [i]);
}

console.warn ('for of');
for (let heroe of heroes) {
    console.log (heroe);
}