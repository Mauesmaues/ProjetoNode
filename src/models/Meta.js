// src/models/Meta.js

const supabase = require("../utils/supabaseClient");
const { BuscarPorID } = require("./Usuario");

class Meta {
  constructor({ id, empresa_id, cpl_meta, data_inicio, data_fim }) {
    this.id = id;
    this.empresa_id = empresa_id;
    this.cpl_meta = cpl_meta;
    this.data_inicio = data_inicio;
    this.data_fim = data_fim;
  }

  static async BuscarMetaPorID (id){
  try{
    const {data, error} = await supabase
    .from('metricas')  
    .select('*')
    .eq('id', this.id)
    .single();
    
    if(error && error.code !== 'PGRST116') throw error;
    return data ? new Meta(data) : null;
  }catch(error){
    throw new Error ('erro ao buscar metricas ');
  }
}
}

module.exports = Meta;
