// src/models/Registro.js
// Exemplo de model para a tabela 'registros'

class Registro {
  constructor({ id, data, empresa_id, total_registros, gasto, cpl_meta }) {
    this.id = id;
    this.data = data;
    this.empresa_id = empresa_id;
    this.total_registros = total_registros;
    this.gasto = gasto;
    this.cpl_meta = cpl_meta;
  }
}

module.exports = Registro;
