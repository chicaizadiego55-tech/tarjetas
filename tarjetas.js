

function pintarTarjetas() {
    const desde = parseInt(document.getElementById("txtDesde").value);
    const hasta = parseInt(document.getElementById("txtHasta").value);
    const salto = parseInt(document.getElementById("txtSalto").value);

    let divTarjetas = document.getElementById("divTarjetas");
    divTarjetas.innerHTML = "";

    for (let i = desde; i <= hasta; i += salto) {
        divTarjetas.innerHTML += "<div class='item'>" + i + "</div>";
    }
}
