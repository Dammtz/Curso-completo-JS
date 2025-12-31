//principal problema `new` para crear objetos con la misma herencia solo es uilizado en programas anteriores
//y se tendria que obligar a otros programadores a trabajar asi

//no tienen las mismas propiedades dam y dams, si es por error, entonces (linea 5)
const dam = {
    nombre: 'Damara',
    edad: 24, 
    //para poder imprimir o ver cada objeto
    //mejor se recomienda utilizar this para hacer referencia al mismo objeto
    imprimir(){
        console.log(`nombre: ${ this.nombre} - edad ${ this.edad}`);
    }
}

const miguel = {
    nombre: 'Miguel',
    edad: 33,
    imprimir(){
        console.log(`nombre: ${ this.nombre} - edad ${ this.edad}`);
    } 
}
//dam.imprimir();
//miguel.imprimir();

//si tuvieramos muchos objetos seria muy desgastante hacer cada uno
//por ello Java tiene la opcion de hacer los mismo tipados/herencias

function Persona (nombre, edad) { //se realiza la funtion para poder agregar sin hacer lo de arriba
    console.log(`se ejecuto esta linea`);

    this.nombre = nombre;
    this.edad = edad;

    this.imprimir= function(){
        console.log(`nombre: ${ this.nombre} - edad ${ this.edad}`);
    } 
    
}
// aqui se pueden agregar sin necesidad de realizar una por uno
const maria = new Persona(`maria`, 18);
const melissa = new Persona (`melissa`, 23);
maria.imprimir();
melissa.imprimir();
