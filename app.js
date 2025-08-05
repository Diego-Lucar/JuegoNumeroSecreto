let numeroSecreto;
let intentos = 1;
let listaNumerosSorteados = [];

function asignaTextoElemento(elemento, texto) {
    let elementoSeleccionado = document.querySelector(elemento);
    elementoSeleccionado.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroUsuario = parseInt(document.getElementById("numeroUsuario").value);
    let textoAcierto = (intentos === 1) ? " intento." : " intentos.";
    if (numeroUsuario < numeroSecreto) {
        asignaTextoElemento("p", "El número secreto es mayor.");
    } else if (numeroUsuario > numeroSecreto) {
        asignaTextoElemento("p", "El número secreto es menor.");
    } else {
        asignaTextoElemento("p", "¡Felicidades! Has acertado el número secreto. En " + intentos + textoAcierto);
        document.getElementById("reiniciar").disabled = false;
        document.getElementById("intentar").disabled = true;
    }

    if (numeroUsuario != numeroSecreto) {
        intentos++;
        return limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector("#numeroUsuario").value = "";
}

function generarNumeroSecreto(rangoMaximo) {
    let numeroGenerado = Math.floor(Math.random() * rangoMaximo) + 1;

    // Si ya se sortearon todos los números posibles, reiniciar la lista
    if (listaNumerosSorteados.length === rangoMaximo) {
        asignaTextoElemento("p", "Todos los números ya han sido sorteados. Reiniciando el juego.");
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(rangoMaximo);
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignaTextoElemento("h1", "Juego del número secreto");
    asignaTextoElemento("p", "Indica un número del 1 al 10.");
    numeroSecreto = generarNumeroSecreto(10);
    console.log(numeroSecreto);
    intentos = 1;
    limpiarCaja();
    document.getElementById("reiniciar").disabled = true;
    document.getElementById("intentar").disabled = false;
}

function reiniciarJuego() {
    condicionesIniciales();
}

condicionesIniciales();