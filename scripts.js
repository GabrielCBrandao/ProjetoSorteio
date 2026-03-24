
const botaoSorteio = document.querySelector('.sort');

function sortearNumeros() {
    const numero1 = Math.ceil(document.getElementById('number1Input').value);
    const numero2 = Math.floor(document.getElementById('number2Input').value);
    const result = Math.floor(Math.random() * (numero2 - numero1 + 1)) + numero1; //Lógica adicionada seguindo a documentação do math.Random() para sortear um número entre numero1 e numero2

    alert(result);
}
botaoSorteio.addEventListener('click', sortearNumeros);