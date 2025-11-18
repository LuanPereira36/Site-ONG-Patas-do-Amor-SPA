// Seleciona os elementos para Login
var loginModal = document.getElementById("loginModal");
var openLoginLink = document.getElementById("openLoginLink");
// Seleciona os elementos para Cadastro
var cadastroModal = document.getElementById("cadastroModal");
var openCadastroLink = document.getElementById("openCadastroLink");

// Seleciona todos os botões de fechar (eles têm a classe comum 'close')
var closeButtons = document.getElementsByClassName("close");


// Função para abrir um modal específico
function openModal(modalElement, event) {
    if (event) event.preventDefault(); // Previne a navegação do link
    modalElement.style.display = "flex";
}

// Função para fechar um modal específico
function closeModal(modalElement) {
    modalElement.style.display = "none";
}


// Event listeners para abrir os modais
openLoginLink.onclick = function(event) {
    openModal(loginModal, event);
}

openCadastroLink.onclick = function(event) {
    openModal(cadastroModal, event);
}


// Event listeners para fechar os modais usando o 'x'
// Percorremos todos os botões de fechar e adicionamos o listener
for (var i = 0; i < closeButtons.length; i++) {
    closeButtons[i].onclick = function() {
        // Encontra o modal pai do botão de fechar clicado e o fecha
        var parentModal = this.closest('.modal');
        if (parentModal) {
            closeModal(parentModal);
        }
    }
}


// Event listener para fechar o modal se o usuário clicar fora do conteúdo
window.onclick = function(event) {
  if (event.target == loginModal) {
    closeModal(loginModal);
  }
  if (event.target == cadastroModal) {
    closeModal(cadastroModal);
  }
}
