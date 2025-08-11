const supabase = require('../utils/supabaseCliente');
const DateFormatter = require('../utils/dateFormatter');
const meta = require('../model/meta');

class MetaControlller{

    static async buscarMetricas (req, resp){

        try{
            let query = supabase
                .from('metricas')
                .select('ad_account_id, impressios, reach, frequencia, clicks, unique_clicks, ctr, unique_ctr, cpc, cpm, cpp, spend, inline_link_clicks, inline_post_engagement ')
        }
        catch (error) {
            throw new Error(`Erro ao buscar métricas: ${error.message}`);
        }
    }
}