## 🚀 Sistema de Gestão de Recrutamento e Seleção

Este projeto é um sistema de gerenciamento de recrutamento e seleção. Como essa é uma área com muitos dados e processos, a ideia é oferecer uma plataforma que centralize informações e ferramentas essenciais ao fluxo de recrutamento/seleção, disponibilizando-as de maneira simples, intuitiva e acessível para todos os profissionais envolvidos.

⚠️ Este é um projeto em andamento, de modo que ainda há implementações pendentes. A lista de itens em __"Próximos passos"__ pode aumentar.

---

## 🛠️ Tecnologias Utilizadas

🧱 Estrutura
- Docker
- Next.js  

🎨 Frontend
- Zod
- Material UI  
- Lottie Files  
- React Hook Form  

⚙️ Backend
- Prisma ORM

💾 Banco de Dados
- PostgreSQL
---

### 💻 Como rodar o projeto
Para rodar este projeto é necessário instalar:
- NodeJs 
- Docker;
- pnpm ou npm;
- Docker compose. *

1. Clonar o projeto usando o comando abaixo: 
    <pre markdown="1">git clone git@gitlab.com:priscilascapin/sistema-de-recrutamento-e-selecao.git</pre>

2. Configurar as variáveis de ambiente copiando o conteúdo do arquivo .env.example para o arquivo .env (você precisará criá-lo).

3. Instalar as dependências: 
    <pre markdown="1">npm install</pre>

3. Dentro da pasta root do projeto, subir os containeres usando o comando abaixo: 
    <pre markdown="1">docker compose up -d</pre>

4. Dentro da pasta root do projeto, rodar as migrations: 
    <pre markdown="1">npx migrate prisma deploy</pre>


💡* _Recomenda-se o uso do Docker Desktop, mais simples de visualizar e já inclui o Docker compose._,

---

### 🛣️ Próximos passos:

🪛 Fixes, melhorias e implementações no backend: 

- [ ]  Implementar autenticação com jwt;
- [ ]  Implementação de testes com Jest;
- [ ]  Implementar criptografia com bcrypt;
- [ ]  Aprimorar a implementação da proteção das rotas;
- [ ]  Modelar a entidade de usuários no backend e estruturar seu gerenciamento;
- [X]  Modelar a entidade de vagas (allocation) no backend e estruturar seu gerenciamento;


🎨 Fixes, melhorias e implementações no Frontend:

- [ ]  Implementação de testes com Jest;
- [ ]  Adicionar seletor de modo light/dark;
- [ ]  Adicionar loaders e componentes de empty state;
- [ ]  Aprimorar o estilo implementando um Theme provider para uniformizar idioma e fontes de maneira mais efetiva;


💻 Telas: 

- [ ]  Estruturar page de vaga;
- [X]  Finalizar home de manager;
- [ ]  Finalizar home de recrutador;
- [ ]  Estruturar page "unauthorized";
- [ ]  Estuturar page de perfil de manager;
- [ ]  Estuturar page de perfil de recrutador;



