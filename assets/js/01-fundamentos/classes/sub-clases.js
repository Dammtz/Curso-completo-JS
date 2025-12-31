
class Persona {

    static _conteo = 0;
    static get conteo(){
        return Persona._conteo + `instancias`;
    }

    static mensaje(){
        console.log(`hola a todos soy un metodo estatico`);
    } 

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

//queremos hacer una nueva clase, pero en lugar de reescribir el codigo, podemos manejar unicamente 
//lo que lo hace unico en la clase y extender persona en heroe para la herencia que ya maneja persona
class Heroe extends Persona {
    clan = `sin clan`;

    //en esta nueva sub clase podriamos poner el constructor pero como es subclase es importante 
    //llamar al principal construcor y en las propiedades poder llamarlas de nuevo como el no,bre frase, etc
    constructor(nombre, codigo, frase){
        super(nombre, codigo, frase);
 
        this.clan = `La liga de la Justicia`;
    }

    quienSoy(){
        console.log(`Soy ${this.nombre}, ${this.clan}`);
        super.quienSoy();
    }
}

const superman = new Heroe(`Clark`, `Superman`, `Soy fuerte`);
console.log(superman);
superman.quienSoy();