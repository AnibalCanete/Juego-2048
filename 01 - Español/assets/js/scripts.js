
document.addEventListener("DOMContentLoaded", () => {
    const cuadriculaDisplay = document.querySelector(".cuadricula");
    const puntajeDisplay = document.querySelector("#puntaje");
    const resultadoDisplay = document.querySelector("#resultado");
    const ancho = 4;
    let cuadrados = [];
    let puntaje = 0;

    // Crear el Tablero de Juego - Create The Playing Board
    function crearTablero() {
        for (let i = 0; i < ancho * ancho; i++) {
            const cuadrado = document.createElement("div");
            cuadrado.innerHTML = 0;
            cuadriculaDisplay.appendChild(cuadrado);
            cuadrados.push(cuadrado);
        }
        generar();
        generar();
    }
    crearTablero();

    // Generar un Nuevo Número - Generate a New Number
    function generar() {
        const numeroAleatorio = Math.floor(Math.random() * cuadrados.length);
        if (cuadrados[numeroAleatorio].innerHTML == 0) {
            cuadrados[numeroAleatorio].innerHTML = 2;
            comprobarFinDelJuego();
        } else generar()
    }

    function moverALaDerecha() {
        for (let i = 0; i < 16; i++) {
            if (i % 4 === 0) {
                let totalUno = cuadrados[i].innerHTML;
                let totalDos = cuadrados[i + 1].innerHTML;
                let totalTres = cuadrados[i + 2].innerHTML;
                let totalCuatro = cuadrados[i + 3].innerHTML;
                let fila = [parseInt(totalUno), parseInt(totalDos), parseInt(totalTres), parseInt(totalCuatro)];

                let filaFiltrada = fila.filter(numero => numero);
                let perdido = 4 - filaFiltrada.length;
                let ceros = Array(perdido).fill(0);
                let nuevaFila = ceros.concat(filaFiltrada);

                cuadrados[i].innerHTML = nuevaFila[0];
                cuadrados[i + 1].innerHTML = nuevaFila[1];
                cuadrados[i + 2].innerHTML = nuevaFila[2];
                cuadrados[i + 3].innerHTML = nuevaFila[3];
            }
        }
    }

    function moverALaIzquierda() {
        for (let i = 0; i < 16; i++) {
            if (i % 4 === 0) {
                let totalUno = cuadrados[i].innerHTML;
                let totalDos = cuadrados[i + 1].innerHTML;
                let totalTres = cuadrados[i + 2].innerHTML;
                let totalCuatro = cuadrados[i + 3].innerHTML;
                let fila = [parseInt(totalUno), parseInt(totalDos), parseInt(totalTres), parseInt(totalCuatro)];

                let filaFiltrada = fila.filter(numero => numero);
                let perdido = 4 - filaFiltrada.length;
                let ceros = Array(perdido).fill(0);
                let nuevaFila = filaFiltrada.concat(ceros);

                cuadrados[i].innerHTML = nuevaFila[0];
                cuadrados[i + 1].innerHTML = nuevaFila[1];
                cuadrados[i + 2].innerHTML = nuevaFila[2];
                cuadrados[i + 3].innerHTML = nuevaFila[3];
            }
        }
    }

    function moverArriba() {
        for (let i = 0; i < 4; i++) {
            let totalUno = cuadrados[i].innerHTML;
            let totalDos = cuadrados[i + ancho].innerHTML;
            let totalTres = cuadrados[i + ancho * 2].innerHTML;
            let totalCuatro = cuadrados[i + ancho * 3].innerHTML;
            let columna = [parseInt(totalUno), parseInt(totalDos), parseInt(totalTres), parseInt(totalCuatro)];

            let columnaFiltrada = columna.filter(numero => numero);
            let perdido = 4 - columnaFiltrada.length;
            let ceros = Array(perdido).fill(0);
            let nuevaColumna = columnaFiltrada.concat(ceros);

            cuadrados[i].innerHTML = nuevaColumna[0];
            cuadrados[i + ancho].innerHTML = nuevaColumna[1];
            cuadrados[i + ancho * 2].innerHTML = nuevaColumna[2];
            cuadrados[i + ancho * 3].innerHTML = nuevaColumna[3];
        }
    }

    function moverAbajo() {
        for (let i = 0; i < 4; i++) {
            let totalUno = cuadrados[i].innerHTML;
            let totalDos = cuadrados[i + ancho].innerHTML;
            let totalTres = cuadrados[i + ancho * 2].innerHTML;
            let totalCuatro = cuadrados[i + ancho * 3].innerHTML;
            let columna = [parseInt(totalUno), parseInt(totalDos), parseInt(totalTres), parseInt(totalCuatro)];

            let columnaFiltrada = columna.filter(numero => numero);
            let perdido = 4 - columnaFiltrada.length;
            let ceros = Array(perdido).fill(0);
            let nuevaColumna = ceros.concat(columnaFiltrada);

            cuadrados[i].innerHTML = nuevaColumna[0];
            cuadrados[i + ancho].innerHTML = nuevaColumna[1];
            cuadrados[i + ancho * 2].innerHTML = nuevaColumna[2];
            cuadrados[i + ancho * 3].innerHTML = nuevaColumna[3];
        }
    }

    function combinarFila() {
        for (let i = 0; i < 15; i++) {
            if (cuadrados[i].innerHTML === cuadrados[i + 1].innerHTML) {
                let totalCombinado = parseInt(cuadrados[i].innerHTML) + parseInt(cuadrados[i + 1].innerHTML);
                cuadrados[i].innerHTML = totalCombinado;
                cuadrados[i + 1].innerHTML = 0;
                puntaje += totalCombinado;
                puntajeDisplay.innerHTML = puntaje;
            }
        }
        comprobarVictoria();
    }

    function combinarColumna() {
        for (let i = 0; i < 12; i++) {
            if (cuadrados[i].innerHTML === cuadrados[i + ancho].innerHTML) {
                let totalCombinado = parseInt(cuadrados[i].innerHTML) + parseInt(cuadrados[i + ancho].innerHTML);
                cuadrados[i].innerHTML = totalCombinado;
                cuadrados[i + ancho].innerHTML = 0;
                puntaje += totalCombinado;
                puntajeDisplay.innerHTML = puntaje;
            }
        }
        comprobarVictoria();
    }

    // Asignar Funciones a Las Teclas - Assign Functions to Keys
    function control(e) {
        if (e.key === "ArrowLeft") {
            llaveIzquierda();
        } else if (e.key === "ArrowRight") {
            llaveDerecha();
        } else if (e.key === "ArrowUp") {
            llaveArriba();
        } else if (e.key === "ArrowDown") {
            llaveAbajo();
        }
    }

    document.addEventListener("keydown", control);

    function llaveIzquierda() {
        moverALaIzquierda();
        combinarFila();
        moverALaIzquierda();
        generar();
    }

    function llaveDerecha() {
        moverALaDerecha();
        combinarFila();
        moverALaDerecha();
        generar();
    }

    function llaveArriba() {
        moverArriba();
        combinarColumna();
        moverArriba();
        generar();
    }

    function llaveAbajo() {
        moverAbajo();
        combinarColumna();
        moverAbajo();
        generar();
    }

    // Comprueba Si Aparece el Número 2048 en los Cuadrados para Ganar - Check For The Number 2048 In The Squares To Win
    function comprobarVictoria() {
        for (let i = 0; i < cuadrados.length; i++) {
            if (cuadrados[i].innerHTML == 2048) {
                resultadoDisplay.innerHTML = "¡Ganaste!";
                document.removeEventListener("keydown", control);
                setTimeout(limpiar, 3000);
            }
        }
    }

    // Comprueba Si No Hay Ceros en el Tablero que Puedas Perder - Check If There Are No Zeros On The Board To Lose
    function comprobarFinDelJuego() {
        let ceros = 0;
        for (let i = 0; i < cuadrados.length; i++) {
            if (cuadrados[i].innerHTML == 0) {
                ceros++;
            }
        }

        if (ceros == 0) {
            resultadoDisplay.innerHTML = "¡Perdiste!";
            document.removeEventListener("keydown", control);
            setTimeout(limpiar, 3000);
        }
    }

    function limpiar() {
        clearInterval(miTemporizador);
    }

    // Agregar Colores - Add Colours
    function agregarColores() {
        for (let i = 0; i < cuadrados.length; i++) {
            if (cuadrados[i].innerHTML == 0) cuadrados[i].style.backgroundColor = "#afa192";
            else if (cuadrados[i].innerHTML == 2) cuadrados[i].style.backgroundColor = "#eee4da";
            else if (cuadrados[i].innerHTML == 4) cuadrados[i].style.backgroundColor = "#ede0c8";
            else if (cuadrados[i].innerHTML == 8) cuadrados[i].style.backgroundColor = "#f2b179";
            else if (cuadrados[i].innerHTML == 16) cuadrados[i].style.backgroundColor = "#ffcea4";
            else if (cuadrados[i].innerHTML == 32) cuadrados[i].style.backgroundColor = "#e8c064";
            else if (cuadrados[i].innerHTML == 64) cuadrados[i].style.backgroundColor = "#ffab6e";
            else if (cuadrados[i].innerHTML == 128) cuadrados[i].style.backgroundColor = "#fd9982";
            else if (cuadrados[i].innerHTML == 256) cuadrados[i].style.backgroundColor = "#ead79c";
            else if (cuadrados[i].innerHTML == 512) cuadrados[i].style.backgroundColor = "#76daff";
            else if (cuadrados[i].innerHTML == 1024) cuadrados[i].style.backgroundColor = "#beeaa5";
            else if (cuadrados[i].innerHTML == 2048) cuadrados[i].style.backgroundColor = "#d7d4f0";
        }
    }

    agregarColores();

    let miTemporizador = setInterval(agregarColores, 50);

})
