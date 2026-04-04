const body = document.body;
const botao_tema = document.getElementById('botao-tema');
const form_cadastro = document.getElementById('form_cadastro')
const inputCnpj = document.getElementById('cnpj');
const inputTelefone = document.getElementById('telefone');


botao_tema.addEventListener("click", () => {
        body.classList.toggle("tema-escuro")
    }
)

const mascaraCnpj = IMask(inputCnpj, {
    mask: '00.000.000/0000-00'
});

const mascaraTelefone = IMask(inputTelefone, {
    mask: '(00) 00000-0000'
});

form_cadastro.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome");
    const cnpj = document.getElementById("cnpj");
    const email = document.getElementById("email");
    const telefone = document.getElementById("telefone");
    const endereco = document.getElementById("endereco");
    const numero = document.getElementById("numero")

    alert(
        "Você cadastrou sua empresa com os seguintes dados:\n\n" +
        "Nome: " + nome.value + "\n" +
        "CNPJ: " + cnpj.value + "\n" +
        "E-mail: " + email.value + "\n" +
        "Telefone: " + telefone.value + "\n" +
        "Endereço: " + endereco.value + "\n" +
        "Número: " + numero.value
    );
})

