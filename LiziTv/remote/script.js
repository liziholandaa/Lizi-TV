
const botoes = document.querySelectorAll("[data-action]");

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const acao = botao.dataset.action;

        const mensagens = {
            up: "Direção para cima",
            down: "Direção para baixo",
            left: "Direção para esquerda",
            right: "Direção para direita",
            select: "Selecionar",
            back: "Voltar",
            home: "Início",
            play: "Reproduzir ou pausar",
            "volume-up": "Aumentar volume",
            "volume-down": "Diminuir volume"
        };

        alert(mensagens[acao] + "\n\nO controle ainda não está conectado ao Chromecast.");
    });
});
