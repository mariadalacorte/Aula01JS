function alteraTexto(){
    const texto = document.getElementById('texto');
    texto.textContent = 'Alterei o texto uhuuu';
}

function calcular(){
    //Entrada
    const valor1 = document.getElementById('vl1').value; //value para pegar o valor digitado
    const valor2 = document.getElementById('vl2').value;

    //Processamento
    let soma = parseInt (valor1) + parseInt (valor2); //let pode ser alterado, diferente do const
    //parseInt para converter string em número inteiro

    //Saída
    alert('A soma dos valores é: ' + soma); //janelinha com a mensagem
}

