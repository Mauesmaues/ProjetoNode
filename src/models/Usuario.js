// src/models/Usuario.js
const supabase = require('../utils/supabaseClient');
const bcrypt = require('bcryptjs');

class Usuario {
    constructor({ id, nome, email, senha, tipo, dataCriação, dataAtualização}) {
        this.id = id;
        this.nome = nome;
        this.email = email;
        this.senha = senha;
        this.tipo = tipo;
        this.dataCriação = dataCriação;
        this.dataAtualização = dataAtualização;
    }

    // Método para criar um novo usuário
    static async criarUsuario(usuarioDAO) {
        try {
            // Hash da senha
            const hashedPassword = await bcrypt.hash(usuarioDAO.senha, 10);
            
            const { data, error } = await supabase
                .from('usuarios')
                .insert([{
                    nome: usuarioDAO.nome,
                    email: usuarioDAO.email,
                    senha: hashedPassword,  
                    tipo: usuarioDAO.tipo || 'user'
                }])
                .select()
                .single();

            if (error) throw error;
            return new Usuario(data);
        } catch (error) {
            throw new Error(`Erro ao criar usuário: ${error.message}`);
        }
    }

    // Método para buscar usuário por email
    static async BuscarUsuarioPorEmail(email) {
        try {
            const { data, error } = await supabase
                .from('usuarios')
                .select('*')
                .eq('email', email)
                .single();

            if (error && error.code !== 'PGRST116') throw error;
            return data ? new Usuario(data) : null;
        } catch (error) {
            throw new Error(`Erro ao buscar usuário: ${error.message}`);
        }
    }

    // Método para buscar usuário por ID
    static async BuscarPorID(id) {
        try {
            const { data, error } = await supabase
                .from('usuarios')
                .select('*')
                .eq('id', id)
                .single();

            if (error && error.code !== 'PGRST116') throw error;
            return data ? new Usuario(data) : null;
        } catch (error) {
            throw new Error(`Erro ao buscar usuário: ${error.message}`);
        }
    }

    // Método para verificar senha
    async verificarSenha(senhaEmTexto) {
        return await bcrypt.compare(senhaEmTexto, this.senha);
    }

    // Método para atualizar usuário
    async update(AtualizadaoDao) {
        try {
            if (AtualizadaoDao.senha) {
                AtualizadaoDao.senha = await bcrypt.hash(AtualizadaoDao.senha, 10);
            }

            const { data, error } = await supabase
                .from('usuarios')
                .update(AtualizadaoDao)
                .eq('id', this.id)
                .select()
                .single();

            if (error) throw error;
            
            // Atualizar propriedades do objeto atual
            Object.assign(this, data);
            return this;
        } catch (error) {
            throw new Error(`Erro ao atualizar usuário: ${error.message}`);
        }
    }

    // Método para deletar usuário
    async delete() {
        try {
            const { error } = await supabase
                .from('usuarios')
                .delete()
                .eq('id', this.id);

            if (error) throw error;
            return true;
        } catch (error) {
            throw new Error(`Erro ao deletar usuário: ${error.message}`);
        }
    }

    // Método para retornar dados seguros (sem senha)
    toSafeObject() {
        const { senha, ...safeUser } = this;
        return safeUser;
    }
}

module.exports = Usuario;