const COSTO_BASE = 100;

let info = [];

let Nombre;
let Destino;
let Dias;
let Fecha;

let nombre;
let destino;
let dias;
let fecha;

document.getElementById("btnCalcular").addEventListener("click", calcularViaje);
document.getElementById("btnHistorial").addEventListener("click", HistorialViajes);

function calcularViaje() {
    Nombre = document.getElementById("inputNombre").value;
    Destino = document.getElementById("SelectDestino").value;
    Dias = parseInt(document.getElementById("inputDias").value);
    Fecha = document.getElementById("inputFecha").value;

    let costo = calcularCosto(Destino, Dias);
    let resumen = GenerarResumen(Nombre, Destino, Dias, Fecha, costo);

    document.getElementById("divResultado").innerHTML = resumen;

}
function HistorialViajes() {
    nombre = document.getElementById("inputNombre").value;
    destino = document.getElementById("SelectDestino").value;
    dias = parseInt(document.getElementById("inputDias").value);
    fecha = document.getElementById("inputFecha").value;

    let informacion = {
        Nombres: nombre,
        Destinos: destino,
        Diass: dias,
        Fechas: fecha
    };

    info.push(informacion);

    MostrarInfo();
}

function calcularCosto(Destino, Dias) {
    let costoTotal = COSTO_BASE * Dias;

    let mes = new Date(Fecha).getMonth() + 1;

    if (Destino === "Playa") {
        costoTotal += 50;
    }
    else if (Destino === "Volcan") {
        costoTotal += 30;
    }
    else {
        costoTotal += 20;
    }

    if (Dias > 5) {
        costoTotal *= 0.9
    }
    if (mes === 12) {
        costoTotal += 100
    }

    return costoTotal;
};

function GenerarResumen(Nombre, Destino, Dias, Fecha, costo) {
    let fechaFormateada = new Date(Fecha).toLocaleDateString();

    if (Nombre === "" || Destino === "" || Dias === "" || Fecha === "") {
        alert("Todos los campos son obligatorios");
    }
    else {
        return ` 
        <h3> Resumen del viaje </h3>
        Nombre: ${Nombre} <br>
        Destino: ${Destino} <br>
        Dias: ${Dias} <br>
        Fecha: ${fechaFormateada} <br>
        Total: Q${costo}
    `
    }

};
function MostrarInfo() {
    let Lista = document.getElementById("DivInfo");
    Lista.innerHTML = "";
    let costos = calcularCosto(Destino, Dias);

    if (info[0].Nombres === "" || info[0].Destinos === "" || info[0].Diass === "" || info[0].Fechas === "") {
        alert("Debe tener por lo menos 1 viaje para mostrar el historial");
    }
    else {
        Lista.innerHTML += `<h3> Historial de Viajes </h3>`;
        for (i = 0; i < info.length; i++) {
            
            let item = document.createElement("li");
            item.innerHTML = "Viaje No." + (i + Number(1)) + "/- " + "Nombre: " + info[i].Nombres + "/- " + "Destino: " + info[i].Destinos + "/- " + "Dias: " + info[i].Diass + "/- " + "Fecha: " + info[i].Fechas + "/- " + "Costo:Q. " + costos;

            Lista.appendChild(item);
        }
    }
}