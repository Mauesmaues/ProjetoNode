const supabase = require('../utils/supabaseClient');
const DateFormatter = require('../utils/dateFormatter');
const Usuario = require('../models/Usuario');

class UsuarioController {
    
    // 📋 MÉTODO PARA EXIBIR FORMULÁRIO DE CADASTRO
    static async exibirFormularioCadastro(req, res) {
        try {
            res.render('usuarios/cadastro', {
                titulo: 'Cadastrar Usuário',
                erro: null,
                usuario: {}
            });
        } catch (error) {
            res.status(500).render('erro', { 
                mensagem: 'Erro ao carregar formulário de cadastro' 
            });
        }
    }

    // ➕ MÉTODO PARA CRIAR NOVO USUÁRIO
    static async criarUsuario(req, res) {
        try {
            const { nome, email, senha, tipo } = req.body;

            // Validação básica
            if (!nome || !email || !senha) {
                return res.status(400).render('usuarios/cadastro', {
                    titulo: 'Cadastrar Usuário',
                    erro: 'Todos os campos são obrigatórios',
                    usuario: { nome, email, tipo }
                });
            }

            // Verificar se email já existe
            const usuarioExistente = await Usuario.BuscarUsuarioPorEmail(email);
            if (usuarioExistente) {
                return res.status(400).render('usuarios/cadastro', {
                    titulo: 'Cadastrar Usuário',
                    erro: 'Este e-mail já está cadastrado',
                    usuario: { nome, email, tipo }
                });
            }

            // Criar novo usuário
            const novoUsuario = await Usuario.criarUsuario({
                nome,
                email,
                senha,
                tipo: tipo || 'user'
            });

            // Redirecionar com sucesso
            req.session.mensagemSucesso = 'Usuário criado com sucesso!';
            res.redirect('/usuarios');

        } catch (error) {
            console.error('Erro ao criar usuário:', error);
            res.status(500).render('usuarios/cadastro', {
                titulo: 'Cadastrar Usuário',
                erro: 'Erro interno do servidor',
                usuario: req.body
            });
        }
    }

    // 📋 MÉTODO PARA LISTAR TODOS OS USUÁRIOS
    static async listarUsuarios(req, res) {
        try {
            const { data: usuarios, error } = await supabase
                .from('usuarios')
                .select('id, nome, email, tipo, created_at')
                .order('created_at', { ascending: false });

            if (error) throw error;

            // Formatar datas para exibição
            const usuariosFormatados = usuarios.map(usuario => ({
                ...usuario,
                created_at: DateFormatter.toBR(usuario.created_at)
            }));

            res.render('usuarios/listar', {
                titulo: 'Lista de Usuários',
                usuarios: usuariosFormatados,
                mensagemSucesso: req.session.mensagemSucesso || null
            });

            // Limpar mensagem da sessão
            req.session.mensagemSucesso = null;

        } catch (error) {
            console.error('Erro ao listar usuários:', error);
            res.status(500).render('erro', { 
                mensagem: 'Erro ao carregar lista de usuários' 
            });
        }
    }

    // 👁️ MÉTODO PARA VISUALIZAR DETALHES DE UM USUÁRIO
    static async visualizarUsuario(req, res) {
        try {
            const { id } = req.params;
            const usuario = await Usuario.BuscarPorID(id);

            if (!usuario) {
                return res.status(404).render('erro', { 
                    mensagem: 'Usuário não encontrado' 
                });
            }

            // Dados seguros (sem senha)
            const dadosSegurosusuario = usuario.toSafeObject();

            res.render('usuarios/detalhes', {
                titulo: 'Detalhes do Usuário',
                usuario: {
                    ...dadosSegurosusuario,
                    dataCriação: DateFormatter.toBR(dadosSegurosusuario.dataCriação)
                }
            });

        } catch (error) {
            console.error('Erro ao visualizar usuário:', error);
            res.status(500).render('erro', { 
                mensagem: 'Erro ao carregar detalhes do usuário' 
            });
        }
    }

    // ✏️ MÉTODO PARA EXIBIR FORMULÁRIO DE EDIÇÃO
    static async exibirFormularioEdicao(req, res) {
        try {
            const { id } = req.params;
            const usuario = await Usuario.BuscarPorID(id);

            if (!usuario) {
                return res.status(404).render('erro', { 
                    mensagem: 'Usuário não encontrado' 
                });
            }

            res.render('usuarios/editar', {
                titulo: 'Editar Usuário',
                usuario: usuario.toSafeObject(),
                erro: null
            });

        } catch (error) {
            console.error('Erro ao carregar formulário de edição:', error);
            res.status(500).render('erro', { 
                mensagem: 'Erro ao carregar formulário de edição' 
            });
        }
    }

    // 🔄 MÉTODO PARA ATUALIZAR USUÁRIO
    static async atualizarUsuario(req, res) {
        try {
            const { id } = req.params;
            const { nome, email, senha, tipo } = req.body;

            // Buscar usuário
            const usuario = await Usuario.BuscarPorID(id);
            if (!usuario) {
                return res.status(404).render('erro', { 
                    mensagem: 'Usuário não encontrado' 
                });
            }

            // Validação básica
            if (!nome || !email) {
                return res.status(400).render('usuarios/editar', {
                    titulo: 'Editar Usuário',
                    erro: 'Nome e email são obrigatórios',
                    usuario: { id, nome, email, tipo }
                });
            }

            // Verificar se email já existe (exceto o próprio usuário)
            if (email !== usuario.email) {
                const emailExistente = await Usuario.BuscarUsuarioPorEmail(email);
                if (emailExistente) {
                    return res.status(400).render('usuarios/editar', {
                        titulo: 'Editar Usuário',
                        erro: 'Este e-mail já está sendo usado por outro usuário',
                        usuario: { id, nome, email, tipo }
                    });
                }
            }

            // Preparar dados para atualização
            const dadosAtualizacao = { nome, email, tipo };
            if (senha && senha.trim() !== '') {
                dadosAtualizacao.senha = senha;
            }

            // Atualizar usuário
            await usuario.update(dadosAtualizacao);

            // Redirecionar com sucesso
            req.session.mensagemSucesso = 'Usuário atualizado com sucesso!';
            res.redirect('/usuarios');

        } catch (error) {
            console.error('Erro ao atualizar usuário:', error);
            res.status(500).render('usuarios/editar', {
                titulo: 'Editar Usuário',
                erro: 'Erro interno do servidor',
                usuario: req.body
            });
        }
    }

    // 🗑️ MÉTODO PARA DELETAR USUÁRIO
    static async deletarUsuario(req, res) {
        try {
            const { id } = req.params;
            
            // Buscar usuário
            const usuario = await Usuario.BuscarPorID(id);
            if (!usuario) {
                return res.status(404).json({ 
                    sucesso: false, 
                    mensagem: 'Usuário não encontrado' 
                });
            }

            // Verificar se não é o próprio usuário logado
            if (req.session.usuario && req.session.usuario.id === parseInt(id)) {
                return res.status(400).json({ 
                    sucesso: false, 
                    mensagem: 'Você não pode deletar sua própria conta' 
                });
            }

            // Deletar usuário
            await usuario.delete();

            res.json({ 
                sucesso: true, 
                mensagem: 'Usuário deletado com sucesso' 
            });

        } catch (error) {
            console.error('Erro ao deletar usuário:', error);
            res.status(500).json({ 
                sucesso: false, 
                mensagem: 'Erro interno do servidor' 
            });
        }
    }

    // 🔍 MÉTODO PARA BUSCAR USUÁRIOS (API)
    static async buscarUsuarios(req, res) {
        try {
            const { termo, tipo } = req.query;
            
            let query = supabase
                .from('usuarios')
                .select('id, nome, email, tipo, created_at');

            // Filtros
            if (termo) {
                query = query.or(`nome.ilike.%${termo}%,email.ilike.%${termo}%`);
            }
            if (tipo) {
                query = query.eq('tipo', tipo);
            }

            const { data: usuarios, error } = await query
                .order('created_at', { ascending: false })
                .limit(50);

            if (error) throw error;

            res.json({
                sucesso: true,
                usuarios: usuarios.map(usuario => ({
                    ...usuario,
                    created_at: DateFormatter.toBR(usuario.created_at)
                }))
            });

        } catch (error) {
            console.error('Erro ao buscar usuários:', error);
            res.status(500).json({ 
                sucesso: false, 
                mensagem: 'Erro ao buscar usuários' 
            });
        }
    }

    // 📊 MÉTODO PARA ESTATÍSTICAS DE USUÁRIOS
    static async estatisticasUsuarios(req, res) {
        try {
            const { data: estatisticas, error } = await supabase
                .rpc('get_user_statistics');

            if (error) throw error;

            res.json({
                sucesso: true,
                estatisticas
            });

        } catch (error) {
            console.error('Erro ao obter estatísticas:', error);
            res.status(500).json({ 
                sucesso: false, 
                mensagem: 'Erro ao obter estatísticas' 
            });
        }
    }

    static async login(req, res) {
        const { email, password } = req.body;

        try {
            // Buscar usuário pelo email
            const { data: usuario, error } = await supabase
                .from('usuarios')
                .select('*')
                .eq('email', email)
                .single();

            if (error || !usuario) {
                return res.status(401).json({
                    sucesso: false,
                    mensagem: 'Email ou senha inválidos'
                });
            }

            // Para teste temporário - comparação direta (INSEGURO - remover em produção)
            if (usuario.senha !== password) {
                return res.status(401).json({
                    sucesso: false,
                    mensagem: 'Email ou senha inválidos'
                });
            }

            // Remover senha do objeto de retorno
            const { senha, ...usuarioSeguro } = usuario;

            // Criar sessão com dados seguros
            req.session.usuario = usuarioSeguro;

            res.json({
                sucesso: true,
                usuario: usuarioSeguro
            });

        } catch (error) {
            console.error('Erro ao fazer login:', error);
            res.status(500).json({
                sucesso: false,
                mensagem: 'Erro ao fazer login'
            });
        }
    }
}

module.exports = UsuarioController;