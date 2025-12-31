
class Singleton {

    //hay dos cosas que se pueden poner para saber que es un Singleton 
    //1 poner static, esta sera la instancia/pieza inicializada de la clase que cuando alguien intente inicializar regrese ese valor
    static instancia; // undefined porque no hay asignado valor
    nombre= ``;

    constructor(nombre= ``){

        //podemos poner el if para que se cumpla el hecho de que no importa que haga un nuevo new regrese a la instancia
        //por lo que => estamos diciendo que si ya existe una instancia aqui hacemos return de singleton
            if (!!Singleton.instancia){//tiene la doble negacion para mejor trabajar con booleanos que con null o undefined

                return Singleton.instancia; //como existe se asigna de la manera como en if
            } 

        Singleton.instancia = this; //si no existiera se asigna de esta manera pero como existe 
        this.nombre = nombre;
    }
}

const instancia1 = new Singleton('Iroman');
const instancia2 = new Singleton('Spiderman');
const instancia3 = new Singleton(`Superman`);

console.log(`Nombre en la instancia1 es: ${instancia1.nombre}`);
console.log(`Nombre en la instancia2 es: ${instancia2.nombre}`);
console.log(`Nombre en la instancia3 es: ${instancia3.nombre}`);