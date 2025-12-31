//manera basica de inicializar una clase 
//codigo mas limpio
//no necesitas especificar como inicializarla
class Persona {

    static _conteo = 0;
    static get conteo(){
        return Persona._conteo + `instancias`;
    }

    static mensaje(){
        console.log(`hola a todos soy un metodo estatico`);
    } 

    //las propuiedades se recomiendan ponerlas antes del constructor
    //Pueden ponerlos o no pero seria el caso ya que podriamos dejarlo para agregar nuevas propiedades
    nombre;
    codigo;
    frase;
    _comida;

    constructor(nombre, codigo, frase){
       
        this.nombre = nombre;
        this.codigo = codigo;
        this.frase = frase;

        Persona._conteo++;
    }
    
    //los sets no pueden tener el mismo nombre que la propiedad en este caso `comida`o se crearia un ciclo infinito
    //ppr lo que se recomienda poner _ antes del argumento para que no se haga el ciclo infinito
    set setComidaFavorita(comida){
        this._comida = comida.toUpperCase();

    }

    get getComidaFavorita(){
        return `La comida favorita de ${this.nombre} es ${this._comida}`;
    }

    quienSoy(){
        console.log(`soy ${this.nombre} y mi identidad es ${this.codigo} `);
    }

    miFrase(){
        //podemos poner this.quienSoy para juntarlos
        console.log(`${this.nombre} dice: ${this.frase}`);
    }

}


const superman = new Persona (`clark`, `superman`, `soy fuerte`);
const spiderman = new Persona(`peter`, `spiderman`, `soy un amigable vecino`);
//console.log(spiderman);
//console.log(superman);

//spiderman.quienSoy();
//superman.quienSoy();
//spiderman.miFrase();
superman.miFrase();

//utilizar el set
superman.setComidaFavorita = `pay de cereza de su mama`;
//console.log(superman.getComidaFavorita);
//console.log(superman);
console.log(`conteo estatico`, Persona._conteo);
console.log (Persona._conteo);
Persona.mensaje();