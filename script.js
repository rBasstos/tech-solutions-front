const botao_tema = document.getElementById('botao-tema');

const body = document.body;

botao_tema.addEventListener("click", () => {
        body.classList.toggle("tema-escuro")
    }
)