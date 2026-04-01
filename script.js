function login() {
    let email = document.querySelector('input[type="email"]').value;
    let senha = document.querySelector('input[type="password"]').value;

    if (email && senha) {
        alert("Login realizado com sucesso!\nEmail: " + email);
        window.location.href = "inicio.html";
    } else {
        alert("Por favor, preencha email e senha.");
    }
}

function cadastrar() {
    let nome = document.querySelector('input[type="text"]').value;
    let email = document.querySelector('input[type="email"]').value;
    let senha = document.querySelector('input[type="password"]').value;
    let termos = document.querySelector('input[type="checkbox"]').checked;

    if (!termos) {
        alert("Você precisa aceitar os termos para se cadastrar.");
        return;
    }

    if (nome && email && senha) {
        alert("Cadastro realizado com sucesso!\nBem-vindo, " + nome + "!");
        window.location.href = "inicio.html";
    } else {
        alert("Preencha todos os campos.");
    }
}

function recuperarSenha() {
    let email = document.getElementById('email').value;
    if (email) {
        alert("Um código de recuperação foi enviado para: " + email);
    } else {
        alert("Digite seu email cadastrado.");
    }
}

function avaliar(nota) {
    document.querySelectorAll('.stars').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.stars')[5 - nota].classList.add('active');
    document.getElementById('nota').innerText = "Você deu " + nota + " estrela(s)";
}

function enviarAvaliacao() {
    let nota = document.getElementById('nota').innerText;
    let comentario = document.querySelector('textarea').value;

    alert("Avaliação enviada!\n" + nota + "\nComentário: " + (comentario || "Nenhum comentário"));
    window.location.href = "inicio.html"
}
