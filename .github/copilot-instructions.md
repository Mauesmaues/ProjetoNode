<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Projeto BI SUPABASE

- Siga o padrão MVC (Model-View-Controller) para toda a estrutura do projeto.
- Utilize Express.js para o backend.
- O frontend pode ser EJS (SSR) ou React (SPA), conforme preferência do usuário.
- O arquivo `src/utils/dateFormatter.js` deve conter todas as funções de tratamento de datas e fuso horário (UTC/UTC-3).
- O projeto deve ser modularizado em `src/models`, `src/views`, `src/controllers`, `src/routes`, `src/utils`.
- Assegure que toda a lógica de filtro e exibição de datas considere o fuso horário brasileiro (UTC-3).
- Utilize variáveis de ambiente para configuração do Supabase.
- Inclua exemplos de conexão e consulta ao Supabase.
- Implemente exportação de dados e visualização em gráficos.
