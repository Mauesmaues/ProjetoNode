
const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/UsuarioController');
const requireLogin = require('../Middleware/MiddlewareLogin');



// Rota protegida para servir o index.html na raiz
router.get('/', requireLogin, (req, res) => {
  const path = require('path');
  res.sendFile(path.join(__dirname, '../index.html'));
});

router.get('/usuarios', UsuarioController.listarUsuarios);
router.get('/usuarios/novo', UsuarioController.exibirFormularioCadastro);
router.post('/usuarios', UsuarioController.criarUsuario);
router.get('/usuarios/:id', UsuarioController.visualizarUsuario);
router.get('/usuarios/:id/editar', UsuarioController.exibirFormularioEdicao);
router.post('/usuarios/:id/editar', UsuarioController.atualizarUsuario);
router.delete('/usuarios/:id', UsuarioController.deletarUsuario);

router.post('/usuarios/:id/login', UsuarioController.login);

const path = require('path');

// Rota GET para exibir o formulário de login
router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../login.html'));
});

// Rota POST para processar o login
router.post('/login', UsuarioController.login);

// Rota para testar conexão Supabase
router.get('/teste-supabase', async (req, res) => {
    try {
        const supabase = require('../utils/supabaseClient');
        
        // Teste simples de conexão
        const { data, error } = await supabase
            .from('usuarios')
            .select('count')
            .limit(1);

        if (error) {
            return res.json({
                sucesso: false,
                erro: 'Erro na conexão Supabase',
                detalhes: error.message,
                code: error.code
            });
        }

        res.json({
            sucesso: true,
            mensagem: 'Conexão Supabase OK',
            data
        });

    } catch (error) {
        res.json({
            sucesso: false,
            erro: 'Erro interno',
            detalhes: error.message
        });
    }
});

// Rota para criar usuário de teste (remover em produção)
router.get('/criar-teste', async (req, res) => {
    try {
        const supabase = require('../utils/supabaseClient');
        
        // Criar usuário diretamente no Supabase sem hash (APENAS PARA TESTE)
        const { data, error } = await supabase
            .from('usuarios')
            .insert([{
                nome: 'Admin Teste',
                email: 'admin@evolution.com',
                senha: '123456', // Senha em texto plano (INSEGURO - apenas para teste)
                tipo: 'admin'
            }])
            .select()
            .single();

        if (error) {
            return res.json({ sucesso: false, mensagem: error.message });
        }

        const { senha, ...usuarioSeguro } = data;
        res.json({ 
            sucesso: true, 
            mensagem: 'Usuário teste criado com sucesso', 
            usuario: usuarioSeguro,
            credenciais: {
                email: 'admin@evolution.com',
                senha: '123456'
            }
        });
    } catch (error) {
        res.json({ sucesso: false, mensagem: error.message });
    }
});

module.exports = router;


