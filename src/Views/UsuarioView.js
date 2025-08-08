document.getElementById('form-cadastro-usuario').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const tipo = document.getElementById('tipo').value;

    // Validação simples
    if (!nome || !email || !senha) {
        alert('Todos os campos são obrigatórios');
        return;
    }

    // Enviar dados para o servidor
    fetch('/usuarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nome, email, senha, tipo })
    })
    .then(response => {
        if (response.ok) {
            alert('Usuário cadastrado com sucesso');
            window.location.href = '/usuarios';
        } else {
            return response.json().then(data => {
                alert(data.erro);
            });
        }
    })
    .catch(error => {
        console.error('Erro ao cadastrar usuário:', error);
        alert('Erro ao cadastrar usuário');
    });
});

document.getElementById('')
const express = require('express');
const router = express.Router();    