
const boton = document.getElementById('miBoton');
const botonRestar = document.getElementById('btnRestar');
const botonReiniciar = document.getElementById('btnReiniciar');
const spanContador = document.getElementById('contador');
const cuerpoTabla = document.getElementById('cuerpo-tabla');
const tarjeta = document.querySelector('.container');
const aviso = document.getElementById('aviso');

let contador = 0;

// Devuelve la hora actual con formato HH:MM:SS
function obtenerHora() {
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
}

// Actualiza el contador y aplica el Reto 2 (mas de 10 likes)
function actualizarVista() {
    spanContador.textContent = contador;
    const superaDiez = contador > 10;
    tarjeta.classList.toggle('alto', superaDiez);
    aviso.hidden = !superaDiez;
}

boton.addEventListener('click', () => {

    contador++;

    // Crear dinamicamente la fila (tr) y sus celdas (td)
    const nuevaFila = document.createElement('tr');
    const celdaNumero = document.createElement('td');
    const celdaHora = document.createElement('td');

    celdaNumero.textContent = contador;
    celdaHora.textContent = obtenerHora();

    nuevaFila.appendChild(celdaNumero);
    nuevaFila.appendChild(celdaHora);

    // La fila mas reciente va al inicio de la tabla
    cuerpoTabla.prepend(nuevaFila);

    actualizarVista();
});

// Reto 1: restar un like y quitar el ultimo registro
botonRestar.addEventListener('click', () => {
    if (contador === 0) return;
    contador--;
    cuerpoTabla.firstElementChild.remove();
    actualizarVista();
});

// Reto 1: reiniciar a cero y limpiar la tabla
botonReiniciar.addEventListener('click', () => {
    contador = 0;
    cuerpoTabla.innerHTML = '';
    actualizarVista();
});
