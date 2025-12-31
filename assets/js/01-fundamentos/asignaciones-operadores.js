
console.warn('asignaciones');

const soyUndefined = underfine;
const soyNull = null;
const soyFalso = falso;

const a1 = false && 'hola mundo' && 150; // Va a dar el ultimo valor
const a2 = 'hola' && 'mundo' && soyFalso && true; // falso porque todas tienen que ser verdaderas
const a3 = soyFalso || 'ya no soy falso'; // Ya no soy falso porque no tiene valor
const a4 = soyFalso || soyUndefined || soyNull || 'ya no soy falso de nuevo'|| true;// 'ya no soy falso de nuevo' poeque lo considera valor
const a5 = soyFalso || soyUndefined || regresaTrue() ||  'ya no soy falso de nuevo' || true; // true