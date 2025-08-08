// src/models/Custo.js
// Exemplo de model para a tabela 'custos'

class Custo {
  constructor({ id, empresa_id, valor, data }) {
    this.id = id;
    this.empresa_id = empresa_id;
    this.valor = valor;
    this.data = data;
  }
}

module.exports = Custo;
