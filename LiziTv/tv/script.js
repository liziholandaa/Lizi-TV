
function atualizarRelogio() {

    const agora = new Date();

    const horario = agora.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const data = agora.toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });

    document.getElementById("clock").textContent = horario;

    document.getElementById("date").textContent = data;
}

atualizarRelogio();

setInterval(atualizarRelogio, 1000);
