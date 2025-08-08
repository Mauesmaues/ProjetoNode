# BI SUPABASE

Um sistema de Business Intelligence conectado ao Supabase, que permite visualizar e analisar métricas de desempenho com filtros de data e empresa.

## Como Começar

### Pré-requisitos
- Node.js (v14 ou superior)
- NPM ou Yarn
- Conta no Supabase com banco de dados configurado

### Instalação
1. Clone este repositório
2. Instale as dependências: `npm install`
3. Configure as variáveis de ambiente no arquivo `.env`
4. Inicie o servidor de desenvolvimento: `npm run dev`
5. Acesse http://localhost:3000

## Estrutura do Projeto
- Padrão MVC (Model-View-Controller)
- Backend: Express.js
- Frontend: EJS (SSR) ou React (SPA)
- Utilitários de data/fuso horário em `src/utils/dateFormatter.js`

## Estrutura da Base de Dados
- **registros**: dados de leads/conversões
- **empresas**: lista de empresas
- **custos**: informações de gastos
- **metas**: metas de CPL e métricas

## Fuso Horário
- Supabase: UTC
- Usuários: UTC-3 (Brasil)
- Toda lógica de data deve considerar essa diferença

## Desenvolvimento
Consulte o arquivo `planejamento_projeto.md` para detalhes.
