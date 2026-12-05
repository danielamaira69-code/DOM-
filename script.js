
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

    const horaExacta = obtenerHora();

    const nuevaFila = document.createElement('tr');

    nuevaFila.innerHTML = `
        <td>${contador}</td>
        <td>${horaExacta}</td>
    `;

    cuerpoTabla.insertBefore(nuevaFila, cuerpoTabla.firstChild);
});
