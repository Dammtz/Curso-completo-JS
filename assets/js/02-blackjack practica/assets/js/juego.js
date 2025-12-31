
const miModulo = (() => {
    'use strict'

    // 2D = diamonds, diamantes
    // 2C = dos de clubs, un 2 de treboles
    // 2H = hearts
    // 2S = spades

    let deck = []
    const tipos = ['C', 'D', 'H', 'S'],
    // podemos borrar esta const porque arriba hay una, quitar ; y poner una , nada mas para OPTIMIZAR
    especiales = ['A', 'J', 'Q', 'K'];
    
    //se optimiza para que si hay mas jugadores no se alargue el codigo quitando una const y haciendo arrays
    //let puntosJugador = 0,
    //   puntosComputadora = 0; entonces=>
    let puntosJugadores = [];


    //referencias del HTML esto se hace para escuchar sonido del boton
    // se deja solo una const y se ponen , para OPTIMIZACION
    const PedirC = document.querySelector('#PedirC'),
          DetenerJ = document.querySelector('#DetenerJ'),
          NuevoJ = document.querySelector('#NuevoJ');

    const divCartasJugadores = document.querySelectorAll( '.divCartas'),
          
          puntosHTML = document.querySelectorAll('small');
    
    
    const inicializarJuego = ( numJugadores = 2 ) => {
        deck = crearDeck();
      
         puntosJugadores = [];
      for( let i = 0; i< numJugadores; i++ ){
         puntosJugadores.push(0);
      } 
        
        puntosHTML.forEach( elem => elem.innerText = 0 );
        divCartasJugadores.forEach(elem => elem.innerHTML = '');
        PedirC.disabled = false;
        DetenerJ.disabled = false;

    }

    // deck.push( i+ 'C'); esto podriamos hacerlo dentreo de la sig const para que nos lance a 2c, 3c... hasta 10 pero tendriamos que repetir codigo de h,s y d, asi que por eso se crea la const tipos
    //esta funcion crea una nueva baraja
    //OPTIMIZACION
    const crearDeck = () => {

        deck = []; //reinicializando el deck
        for( let i = 2; i <= 10; i++) {
            for(let tipo of tipos) {
                deck.push( i + tipo);
            }
        }
        for( let tipo of tipos ) {
            for( let esp of especiales) {
                deck.push(esp + tipo);
            }
        }
        // regresando el deck arriba este se quita deck = _.shuffle( deck );
        // se quita para no ver en consola console.log ( deck );
        return _.shuffle( deck );
    }

    
    // para OPTIMIZAQCION quitar crearDeck() y ponerlo al inicio

   
    //Esta funcion me permite tomar una carta
    const pedirCarta = () => {
        if(deck.length === 0){
            throw 'No hay cartas disponibles'
        }
        // para OPTIMIZACION se retorna directo abajo sin crear const... const carta = deck.pop();
        return deck.pop();
    }

    //pedirCarta();

    //const valorCarta = ( carta ) => {

        //esto se hace ya que al no ponerlo el 10 solo es 1 enonces cortamos con substring para ayudar a que la ultima desaparezca y solo tenga el 10
        //const valor = carta.substring( 0, carta.length - 1);
        //let puntos = 0; para reducir el codigo no se utiliza
        //2=2, 5=5...
        //if( isNaN (valor) ){
        //   puntos = (valor === 'A') ? 11 : 10;
        //} else {
        //    puntos = valor * 1 ;
        //}
        //console.log (puntos);
        //console.log ({valor});
    //}
    //como se veria reducido el codigo?
    const valorCarta = ( carta ) => {
        
        const valor = carta.substring( 0, carta.length - 1);
        return (isNaN(valor)) ?
        (valor === 'A') ? 11 : 10
        : valor * 1;
    }


    //se crea una funtion para OP utilizando arrays de los puntos
    // Turno: 0 = 1er jugador y asi consecutivamente, ultimo compu
    const acumularPuntos = ( carta, turno ) => {

        puntosJugadores [turno] = puntosJugadores [turno] + valorCarta (carta);
        puntosHTML[ turno ].innerText = puntosJugadores [turno];
        return puntosJugadores[turno];
    }

    //funcion para crear carta 
    const crearCarta = ( carta, turno ) => {
        
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${ carta }.png`; //para crear una carta 3H, 6D etc
        imgCarta.classList.add('carta');
        divCartasJugadores [turno].append(imgCarta);
    }

    const determinarGanador = () => {

        const [puntosMinimos, puntosComputadora] = puntosJugadores;

        setTimeout (() => {
            if ( puntosComputadora === puntosMinimos ){
                alert('Nadie gano :( buuu');
            } else if (puntosMinimos > 21) {
                alert('Perdiste, bujaja, computadora gana');
            } else if ( puntosComputadora > 21){
                alert('Ganaste, ¡felicidades! :)');
            } else {
                alert('Perdiste, bujaja, computadora gana');
            }
            }, 150 );

    }

    //turno computadorts
    const turnoComputadora = ( puntosMinimos ) => {
        let puntosComputadora = 0; 
        do{
        const carta = pedirCarta();
        puntosComputadora = acumularPuntos(carta, puntosJugadores.length -1);
        crearCarta(carta, puntosJugadores.length -1);
        
        //por OP se quito de esta manera para poder agregar mas jugadores
        //puntosComputadora = puntosComputadora + valorCarta (carta);
        //puntosHTML[1].innerText = puntosComputadora;
        
        //const imgCarta = document.createElement('img');
        //imgCarta.src = `assets/cartas/${ carta }.png`; //para crear una carta 3H, 6D etc
        //imgCarta.classList.add('carta');
        //divCartasComputadora.append(imgCarta);

        } while( (puntosComputadora < puntosMinimos) && (puntosMinimos <= 21) );
    
        determinarGanador();
    
    }


    //Eventos
    PedirC.addEventListener('click', () => {
        
        const carta = pedirCarta();
        const puntosJugador = acumularPuntos( carta, 0 );
        
        crearCarta( carta, 0);
        
        //puntosJugadores = puntosJugadores + valorCarta (carta);
        //puntosHTML[0].innerText = puntosJugador;

        // crear esto// <img class="carta" src="assets/cartas/10C.png"></img>, luego por OP se quita porque hicimos una nueva funtion para crear la carta
        //const imgCarta = document.createElement('img');
        //imgCarta.src = `assets/cartas/${ carta }.png`; //para crear una carta 3H, 6D etc
        //imgCarta.classList.add('carta');
        //divCartasJugador.append(imgCarta);

        if (puntosJugador > 21){
            console.warn('Lo siento mucho, perdiste');
            PedirC.disabled = true;
            DetenerJ.disabled = true;
            turnoComputadora (puntosJugador);

        } else if (puntosJugador === 21){
            console.warn('21, ¡genial!')
            PedirC.disabled = true;
            DetenerJ.disabled = true;
            turnoComputadora (puntosJugador);
        }
    });


    DetenerJ.addEventListener ('click', () => {
        PedirC.disabled = true;
        DetenerJ.disabled = true;

        turnoComputadora(puntosJugadores [0]);
    });

    NuevoJ.addEventListener('click', () => {

        inicializarJuego();

        //console.clear();
        //deck = [];
        //deck = crearDeck();

        //puntosJugador = 0;
        //puntosComputadora = 0;
        
        //puntosHTML[0].innerText = 0;
        //puntosHTML[1].innerText = 0;

        //divCartasComputadora.innerHTML = '';
        //divCartasJugador.innerHTML = '';
        //PedirC.disabled = false;
        //DetenerJ.disabled = false;

    });


    return {
       nuevoJuego: inicializarJuego
    };
})();