# 🐾 FindAFriend API (Adoção de Pets) — Backend

API backend para **adoção de pets**, onde **ONGs/Organizações** se cadastram, se autenticam e **criam pets**. Usuários podem **listar pets por cidade**, **filtrar** por características e **ver o perfil do pet** para entrar em contato direto com a organização.

> Projeto pensado para portfólio, demonstrando arquitetura, testes e boas práticas com Node.js + TypeScript.

-------------------------------------------//-------------------------------------------

## ✅ Funcionalidades

• Cadastro de **Organização (Org)**<br>
• Autenticação com **JWT** + **Refresh Token via Cookie**<br>
• Criação de **Pets** (rota protegida)<br>
• Listagem de pets por **cidade/estado**<br>
• Listagem de pets por **filtros** (idade, energia, porte, independência)<br>
• Perfil completo de um pet (inclui dados para contato com a Org)<br>
• Integração com **ViaCEP** para obter **cidade/UF** a partir do CEP da organização

-------------------------------------------//-------------------------------------------

## 🧠 Tecnologias e Metodologias

**Core**

• Node.js + **Fastify**<br>
• **TypeScript**<br>
• **Prisma ORM** + PostgreSQL<br>
• **Docker** (PostgreSQL via docker-compose)<br>
• **Zod** (validação e parse de entrada + env validation)

**Arquitetura / Boas práticas**

• **SOLID** (serviços isolados, responsabilidades bem definidas)<br>
• **Service Layer** (regras de negócio em `services/`)<br>
• **Repository Pattern** (contratos + implementação Prisma/In-Memory)<br>
• **Factory Pattern** (injeção de dependências via `factories/`)<br>
• Tratamento centralizado de erros (Zod + fallback 500)

**Testes**

• **Vitest** (unit e e2e em projetos separados)<br>
• **Supertest** (E2E)<br>
• Reset do banco de teste automático no setup E2E (`prisma migrate reset --force`)

-------------------------------------------//-------------------------------------------

## 🗂️ Estrutura (alto nível)

• `src/modules/http` → controllers, rotas e middlewares (Fastify)<br>
• `src/modules/services` → regras de negócio (use-cases)<br>
• `src/modules/repositories` → contratos + Prisma + InMemory<br>
• `src/modules/factories` → composição (injeção) dos serviços<br>
• `prisma/` → schema + migrations<br>
• `src/tests/unit` → testes unitários<br>
• `src/tests/e2e` → testes end-to-end (com setup do banco)

-------------------------------------------//-------------------------------------------

## 🔧 Requisitos

• Node.js (recomendado: versão >= 22)<br>
• Yarn<br>
• Docker + Docker Compose

-------------------------------------------//-------------------------------------------

## ⚙️ Variáveis de Ambiente

Existe `.env.example` e `.env.test.example` na raiz.

### 1) Ambiente de desenvolvimento

Crie um `.env` na raiz (copiando do exemplo) 👇

`cp .env.example .env`

Conteúdo Exemplo:

NODE_ENV=development<br>
DATABASE_URL="postgresql://docker:docker@localhost:5433/findfriend?schema=public"<br>
JWT_SECRET="your_secret"

### 2) Ambiente de testes (E2E)

Crie um `.env.test` na raiz (copiando do exemplo) 👇

`cp .env.test.example .env.test`

Conteúdo Exemplo:

NODE_ENV=test<br>
DATABASE_URL="postgresql://docker:docker@localhost:5433/findfriend_test?schema=public"

-------------------------------------------//-------------------------------------------

## 🐘 Subindo o PostgreSQL com Docker

O projeto já possui docker-compose.yml configurado para expor o Postgres na porta 5433.

Subir o banco 👇

`docker compose up -d`

Parar o banco 👇

`docker compose stop`

Ver containers 👇

`docker ps`

📦 Instalação 👇

`yarn install`

-------------------------------------------//-------------------------------------------


🧱 Prisma (migrations / studio)

O Prisma usa **prisma/schema.prisma** e as migrations estão em **prisma/migrations**.

Rodar migrations no banco de DEV 👇

`yarn prisma migrate dev`

Abrir Prisma Studio (DEV) 👇

`yarn prisma studio`

▶️ Rodando a API
Desenvolvimento (watch) 👇

`yarn dev`

Servidor padrão: **http://localhost:3333**

-------------------------------------------//-------------------------------------------

🧪 Testes (scripts do package.json)

Todos os scripts disponíveis (conforme package.json):

• yarn test:unit → roda testes unitários<br>
• yarn test:unit:watch → unit em watch<br>
• yarn test:e2e → roda testes E2E (single worker)<br>
• yarn test:e2e:watch → E2E em watch<br>
• yarn test:coverage → coverage<br>
• yarn test:ui → interface web do Vitest

**Os E2E carregam .env.test e fazem reset do banco automaticamente via prisma migrate reset --force (setup E2E).**

-------------------------------------------//-------------------------------------------

🧪 Preparando o banco de TESTE (E2E) no Postgres do Docker

Antes de rodar E2E, crie o banco findfriend_test dentro do container.

1. Pegue o IMAGE_ID (ou CONTAINER ID) 👇

`docker ps`

2. Crie a database de testes 👇

`docker exec -it {IMAGE_ID} psql -U docker -d findfriend -c "CREATE DATABASE findfriend_test;"`

3. Abrir o banco de teste no Prisma Studio (browser)

No Windows (CMD), setando DATABASE_URL temporariamente 👇

`set DATABASE_URL=postgresql://docker:docker@localhost:5433/findfriend_test?schema=public`<br>
`yarn prisma studio`

-------------------------------------------//-------------------------------------------

🧩 Testando rotas no Insomnia

Na raiz do projeto existe:

📄 Insomnia_Teste.json

Como usar

1. Importar o arquivo no Insomnia

2. Ajustar as variáveis de ambiente:<br>
• token (JWT) para acessar a rota protegida de criação de pet<br>
• petId para consultar o perfil do pet

Dica: primeiro registre uma Org → autentique → copie o token retornado → use nas rotas protegidas.

-------------------------------------------//-------------------------------------------

🔐 Autenticação (JWT + Refresh)

• Login retorna token (JWT) no body<br>
• Também seta cookie httpOnly refreshToken<br>
• Endpoint de refresh gera um novo token e renova o cookie

⚠️ Observação importante (ambiente local):<br>
O cookie do refresh é setado com secure: true. Em HTTP local (sem HTTPS), alguns clientes/navegadores podem não aceitar cookie secure.<br>
Se precisar testar o refresh token em localhost via HTTP, considere:<br>
• testar via HTTPS (proxy) ou<br>
• ajustar secure para depender do ambiente (ex.: env.NODE_ENV === "production")

-------------------------------------------//-------------------------------------------

🛣️ Endpoints (resumo)
Orgs

• POST /orgs → cadastrar organização<br>
• POST /authenticate → autenticar (retorna token + cookie refresh)<br>
• PATCH /token/refresh → refresh token (lê cookie)

Pets

• POST /pets → criar pet (precisa JWT)<br>
• GET /pets/:petId → perfil do pet<br>
• GET /pets/fetch/city?state=...&city=... → listar por cidade<br>
• GET /pets/fetch/filters?state=...&city=...&age=...&energy=...&size=...&level_independence=... → listar por filtros<br>

🧾 Exemplos de payloads (rápido)<br>
Criar Org — POST /orgs

{<br>
  "name": "ONG Exemplo",<br>
  "email": "ong@email.com",<br>
  "password": "123456",<br>
  "whatsapp": "21999999999",<br>
  "cep": "27210000",<br>
  "address": "Rua Exemplo, 123",<br>
  "latitude": -22.523,<br>
  "longitude": -44.104<br>
}

**A API consulta o CEP (ViaCEP) para obter city e state.**

-------------------------------------------//-------------------------------------------

🧱 Por que esse projeto é “portfolio-ready”?

• Arquitetura limpa com services + repositories + factories<br>
• Testes unitários e e2e (com reset de banco e ambiente separado)<br>
• Validações fortes com Zod (inputs e env)<br>
• Banco e setup simplificados com Docker + Prisma<br>
• Padrões e boas práticas aplicados (SOLID + Design Patterns)

📄 Licença

Projeto para fins de portfólio.