let dona = {
    sabor: 'glasseada',
    tamano: 'chica',
    vivo: false,
    precio: 40,
    coord: {
        lat: 50.342,
        long: 26.273,
    },
    panes: ['elote', 'margarita', 'mantequilla'],
    cafe: {
        hecho: 'cafetera',
        sin: 'leche',
    }
};
console.log (dona);
console.log ('sabor', dona.sabor);
console.log ('sabor', dona ['sabor']);
console.log ('precio', dona.precio);
console.log ('no.panes', dona.panes.length);

delete dona.vivo;
console.log (dona);
dona.viva = true;
const entries = Object.entries (dona);
console.log (entries);

Object.freeze (dona);