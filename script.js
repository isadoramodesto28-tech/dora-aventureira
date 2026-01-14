// Perguntas e respostas
const quizData = [
    { pergunta: "Quando foi nosso primeiro beijo?", resposta: "01/10/2024" },
    { pergunta: "Quando foi o pedido de namoro?", resposta: "08/11/2024" },
    { pergunta: "Qual será o nome da nossa filha? O nome inteiro viu kaka", resposta: "Laura Modesto Brito" },
    { pergunta: "Qual será o nome do nosso filho?", resposta: "José Henrique Modesto Brito" }
];

let perguntaAtual = 0;

function comecarJogo() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    mostrarPergunta();
}

function mostrarPergunta() {
    const input = document.getElementById('respostaInput');
    input.value = "";
    input.style.display = "inline-block";        // Mostrar input
    document.getElementById('pergunta').innerText = quizData[perguntaAtual].pergunta;
}

function checarResposta() {
    const resposta = document.getElementById('respostaInput').value.trim();
    if(resposta.toLowerCase() === quizData[perguntaAtual].resposta.toLowerCase()) {
        alert("Acertou xuxuzinho kkkk 💖");
        perguntaAtual++; // passa automaticamente para a próxima pergunta
        if(perguntaAtual < quizData.length) {
            mostrarPergunta(); // mostra próxima pergunta
        } else {
            document.getElementById('quiz').style.display = 'none';
            document.getElementById('final').style.display = 'block';
        }
    } else {
        alert("errouuuuuuuuuuuuuuuuuuuuuuu otaro kkkk 💖");
    }
}


