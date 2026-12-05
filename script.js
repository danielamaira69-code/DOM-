
const boton = document.getElementById('miBoton');
const spanContador = document.getElementById('contador');
const cuerpoTabla = document.getElementById('cuerpo-tabla');

let contador = 0;

// Devuelve la hora actual con formato HH:MM:SS
function obtenerHora() {
    const ahora = new Date();
    const hh = String(ahora.getHours()).padStart(2, '0');
    const mm = String(ahora.getMinutes()).padStart(2, '0');
    const ss = String(ahora.getSeconds()).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
}

boton.addEventListener('click', () => {

    contador++;
    spanContador.textContent = contador;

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
});
