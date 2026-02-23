// Seleciona o botão pelo ID 'showMessage' e armazena na variável 'btn'

const btn = document.getElementById('showMessage');
// Seleciona a caixa de mensagem pelo ID 'messageBox' e armazena na variável 'box'

const box = document.getElementById('messageBox');
// Cria um array com mensagens que serão exibidas na caixa
const messages = [
'Olá, mundo!',
'Bem-vindo à programação!',
'Você está indo muito bem',
'Continue praticando',
'Frontend é divertido!'
];
// Variável para controlar qual mensagem está sendo exibida no momento

let current = 0;
// Adiciona um "ouvinte de evento" ao botão, que será acionado quando ele for clicado

btn.addEventListener('click', () => {
// Adiciona a classe 'show' à caixa de mensagem para ativar a animação CSS

box.classList.add('show');
// Define o conteúdo de texto da caixa com a mensagem atual do array

box.textContent = messages[current];
// Atualiza o índice para a próxima mensagem.
// Quando chega ao final do array, volta para o início (efeito de loop).

current = (current + 1) % messages.length;
});