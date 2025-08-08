// src/models/Meta.js
// Exemplo de model para a tabela 'metas'

class Meta {
  constructor({ id, empresa_id, cpl_meta, data_inicio, data_fim }) {
    this.id = id;
    this.empresa_id = empresa_id;
    this.cpl_meta = cpl_meta;
    this.data_inicio = data_inicio;
    this.data_fim = data_fim;
  }
}

module.exports = Meta;
