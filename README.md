Catálogo de Produtos Pro – Full Stack
Esta aplicação é uma plataforma de gerenciamento de inventário que une uma arquitetura robusta em .NET 9 com uma interface moderna e reativa em React 18.

Sumário
Visão Geral

Tecnologias Utilizadas

Arquitetura do Backend

Arquitetura do Frontend

Decisões Técnicas e Raciocínio

Instalação e Execução

Visão Geral
O projeto foi concebido para ir além de um CRUD básico, focando em regras de negócio reais, como controle de estoque crítico, integridade de dados (Soft Delete) e experiência do usuário (Dashboard e Dark Mode).

Tecnologias Utilizadas
Backend
C# / .NET 9: Versão mais recente para alta performance.

EF Core (Code First): Mapeamento objeto-relacional com SQL Server LocalDB.

Swagger: Documentação automática da API.

Frontend
React 18 + TypeScript: Tipagem estática para evitar erros em tempo de execução.

React Router Dom: Gerenciamento de rotas SPA.

CSS Modules: Escopo local de estilos para evitar conflitos de classes.

Context API: Gerenciamento de estado global para temas (Dark Mode).

Arquitetura do Backend
A aplicação segue os princípios da Clean Architecture, dividida em camadas para garantir que o domínio permaneça isolado de detalhes técnicos.

Domain: Contém a entidade Produto, onde residem as validações de regra de negócio (ex: preço > 0).

Application: Gerencia o fluxo de dados através de Serviços e DTOs, protegendo a exposição direta da entidade.

Infrastructure: Implementa a persistência via Repositories e configuração do DbContext.

API: Controllers enxutos que apenas orquestram as requisições HTTP.

Arquitetura do Frontend
A estrutura foi organizada por Funcionalidades (Features), facilitando a escalabilidade:

Features: Pastas como catalog e product contêm seus próprios componentes, hooks e estilos específicos.

Hooks Customizados: A lógica de consumo da API foi extraída para hooks como useProducts.ts, permitindo que os componentes foquem apenas na renderização.

UI Global: Componentes reutilizáveis como Navbar, ConfirmModal e Input.

Theming: Implementação de Dark Mode utilizando variáveis CSS nativas e localStorage para persistência.

Decisões Técnicas e Raciocínio
Nesta seção, explico o porquê de cada escolha estratégica:

1. Integridade de Dados com Soft Delete
Optei por não remover produtos permanentemente do banco. O método Desativar() marca o produto como inativo. Isso preserva o histórico de vendas/estoque e permite auditoria, uma prática padrão em sistemas ERP reais.

2. DTOs para Segurança
Criei DTOs específicos para Criação, Atualização e Resposta. Isso impede que campos sensíveis (como DataCadastro) sejam manipulados pelo cliente e reduz o tráfego de rede enviando apenas o necessário.

3. Dashboard Gerencial (Diferencial)
Adicionei uma DashboardPage que processa estatísticas em tempo real (valor total em estoque, itens críticos). Isso transforma uma lista simples em uma ferramenta de tomada de decisão para o lojista.

4. Sistema de Temas (Dark Mode)
Implementado via atributo data-theme no html. Essa escolha técnica permite que todo o CSS da aplicação responda instantaneamente à troca de tema sem necessidade de re-renderizações custosas do React.

Instalação e Execução

Backend
1. Acesse a pasta do servidor: `cd backend`
2. Certifique-se de ter o SQL Server LocalDB instalado.
3. Execute as migrations: `dotnet ef database update`
4. Inicie o servidor: `dotnet run`

Frontend
1. Acesse a pasta do cliente: `cd frontend`
2. Instale as dependências: `npm install`
3. Inicie a aplicação: `npm run dev`

O que eu faria com mais tempo?
Paginação no Servidor: Para lidar com milhares de produtos sem perda de performance.

Testes Unitários: Implementação de xUnit no backend e Vitest no frontend.

Autenticação: Proteção das rotas de edição e exclusão via JWT.

Docker: Containerização da aplicação para facilitar o deploy.

Autoavaliação e Débitos Técnicos (Justificativa)
Reconheço que em um cenário real, certas simplificações seriam evoluídas. Abaixo defendo as escolhas feitas em função do tempo de entrega:

Entidade Categoria: Atualmente implementada como string. A escolha priorizou a entrega do fluxo principal (CRUD de produtos). Em uma v2.0, a normalização para uma entidade Categoria independente seria a prioridade para evitar inconsistências textuais no banco.

Paginação no Servidor: A listagem atual retorna o conjunto completo de dados. Para catálogos massivos, implementaria a paginação diretamente no SQL via LINQ (Skip/Take) para otimizar o tráfego de rede.

Resiliência e Erros: Implementaria um Middleware de Exceção Global no Backend para garantir que qualquer falha retorne um formato padronizado de erro para o frontend, melhorando a segurança.

Desenvolvido por Isaac Rocha – Focado em entregar código limpo, escalável e centrado no usuário.