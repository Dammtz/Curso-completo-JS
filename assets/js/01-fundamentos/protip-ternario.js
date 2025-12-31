 
 const amigo = false;
 const amigoArray = [
    'peter',
    'tony',
    'dr, strage',
    amigo ? 'thor' : 'loki'
 ];

 console.log (amigoArray);

 const nota = 98; // A+. A, B+
 const calificacion = nota >= 95 ? 'A+' :
                      nota >= 90 ? 'A' :
                      nota >= 85 ? 'B+' :
                      nota >= 80 ? 'B' :
                      nota >= 75 ? 'C+' :
                      nota >= 70 ? 'C' : 'F';

       console.log(nota, calificacion);