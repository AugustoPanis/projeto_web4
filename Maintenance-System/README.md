Nome: Sistema de manutenção de equipamentos
Objetivo:
Tecnologias:HTML, CSS, Node ...
Autor: Andrei

# Sistema de Controle e Manutenção de Equipamentos

Aplicação web para gerenciar equipamentos, técnicos, categorias, locais e ordens de serviço. O backend é uma API em Node.js e o frontend é uma Single Page Application em JavaScript puro. A autenticação é feita com Firebase.

## Funcionalidades

* **Dashboard:** total de equipamentos ativos, em manutenção preventiva e em manutenção, com listagem e busca.
* **Equipamentos:** nome, status, número de patrimônio, data de aquisição, local, categoria e foto (PNG, JPG ou WebP, até 2 MB).
* **Técnicos:** nome, e-mail, senha, especialidade e telefone. O cadastro cria o login no Firebase e o registro no banco.
* **Categorias:** descrição, peso e altura.
* **Locais:** descrição, CEP, rua, complemento, bairro, cidade e estado.
* **Ordens de serviço:** descrição, equipamento, técnico, status e prioridade.
* **Autenticação:** login, cadastro e recuperação de senha.

## Perfis de acesso


| Perfil                          | Acesso                                 |
| ------------------------------- | -------------------------------------- |
| Usuário padrão (sem claim)    | Todas as telas e ações               |
| Técnico (`role: "technician"`) | Somente a tela de**Ordem de serviço** |

O perfil é gravado como *custom claim* no token do Firebase e verificado em três camadas:

1. **Backend (segurança real):** o middleware `blockTechnicians` retorna `403 ACCESS_DENIED` nas rotas restritas.
2. **Router do frontend:** o técnico só acessa as rotas liberadas e é redirecionado para `/work-order`.
3. **Interface:** elementos marcados com `data-hide-for="technician"` são removidos para o técnico.

## Tecnologias

**Backend**

* Node.js e Express
* Prisma ORM
* Supabase (PostgreSQL)
* Firebase Admin SDK

**Frontend**

* JavaScript puro (ES Modules), sem framework
* Firebase Client SDK
* Bootstrap
* History API para o roteamento

## Arquitetura

### Backend

```
Requisição → Rota → requireAuth → blockTechnicians (se restrita)
           → Controller → Service → Repository (Prisma) → Banco
                                  ↘ Firebase Admin (Auth)
```

* **Controllers:** recebem a requisição e devolvem a resposta.
* **Services:** regras de negócio e integração com o Firebase.
* **Repositories:** acesso ao banco via Prisma.
* **Erros:** a classe `AppError` carrega `statusCode` e `code`. O `errorHandler` global responde sempre no formato:

```json
{ "code": "ACCESS_DENIED", "message": "Acesso negado para técnicos" }
```

### Frontend

* `router.js`: lê a URL, verifica login e perfil, carrega o HTML da página em `#app` e chama o controller.
* **Controllers:** ligam a view aos services.
* **Views:** manipulam o DOM.
* **Services:** chamam a API enviando o ID token do Firebase no header `Authorization: Bearer <token>`.
* `errorMessages.js`: converte os `code` da API e do Firebase em mensagens amigáveis.

## Estrutura de pastas

```
Maintenance-System/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/          # firebaseAdmin, conexão com o banco
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── middlewares/     # requireAuth, blockTechnicians, errorHandler
│   │   ├── errors/          # AppError
│   │   └── server.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── css/grid.css
    ├── pages/               # HTML de cada tela
    ├── controllers/
    ├── services/
    └── router/
```

## Pré-requisitos

* Node.js 18 ou superior
* Projeto no [Firebase](https://console.firebase.google.com/) com Authentication (e-mail/senha) ativado
* Projeto no [Supabase](https://supabase.com/)

## Instalação

### 1. Clonar o repositório

```bash
git clone <url-do-repositorio>
cd Maintenance-System
```

### 2. Backend

```bash
cd backend
npm install
```

Crie o arquivo `.env`:

```env
# Supabase: conexão pelo pooler (usada pela aplicação)
DATABASE_URL="postgresql://usuario:senha@host:6543/postgres?pgbouncer=true"

# Supabase: conexão direta (usada pelas migrations)
DIRECT_URL="postgresql://usuario:senha@host:5432/postgres"

# Firebase Admin SDK (conta de serviço)
# Preencha conforme a configuração em src/config/firebaseAdmin.js
```

No `schema.prisma`, o datasource precisa das duas URLs:

```prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}
```

Aplique as migrations e gere o Prisma Client:

```bash
npx prisma migrate dev
npx prisma generate
```

Inicie o servidor:

```bash
npx nodemon src/server.js
```

A API sobe na porta `3000`.

> Use `prisma migrate dev` para criar migrations. O comando `prisma dev` apenas inicia um Postgres local e não altera o banco do Supabase.

### 3. Frontend

Preencha as credenciais do Firebase Client SDK no arquivo de configuração do frontend (`firebase.js`). Elas ficam em **Configurações do projeto > Seus apps > Configuração do SDK**.

Sirva a pasta `frontend` com um servidor estático. Como o roteamento usa a History API, o servidor precisa devolver o `index.html` para qualquer rota (`/dashboard`, `/work-order` etc.).

```bash
npx serve -s frontend
```

## Cadastro de técnicos

O cadastro de um técnico executa estes passos no backend:

1. Cria o usuário no Firebase Auth.
2. Define a claim `role: "technician"` com `setCustomUserClaims`.
3. Salva o técnico no banco, guardando o `uid` do Firebase.

Se o passo 3 falhar, o usuário criado no Firebase é removido para não deixar um login órfão.

Na exclusão, o técnico é removido do banco e depois do Firebase. Um técnico com ordens de serviço vinculadas não pode ser excluído.

> Técnicos criados antes da claim existir não têm `role`. Defina a claim manualmente ou recadastre-os. A mudança só vale depois que o token for renovado (novo login).

## Códigos de erro da API


| Código                      | Status | Significado                         |
| ---------------------------- | ------ | ----------------------------------- |
| `UNAUTHENTICATED`            | 401    | Token não enviado                  |
| `INVALID_TOKEN`              | 401    | Token inválido ou expirado         |
| `ACCESS_DENIED`              | 403    | Perfil sem permissão para a ação |
| `RECORD_NOT_FOUND`           | 404    | Registro não encontrado            |
| `DUPLICATE_RECORD`           | 409    | Registro duplicado                  |
| `TECHNICIAN_HAS_WORK_ORDERS` | 409    | Técnico com ordens de serviço     |
| `EQUIPMENT_HAS_WORK_ORDERS`  | 409    | Equipamento com ordens de serviço  |
| `INTERNAL_ERROR`             | 500    | Erro interno do servidor            |

## Rotas do frontend


| Rota               | Página            | Técnico  |
| ------------------ | ------------------ | --------- |
| `/login`           | Login              | Pública  |
| `/register`        | Cadastro           | Pública  |
| `/forgot-password` | Recuperar senha    | Pública  |
| `/dashboard`       | Dashboard          | Bloqueado |
| `/equipment`       | Equipamentos       | Bloqueado |
| `/technicians`     | Técnicos          | Bloqueado |
| `/category`        | Categorias         | Bloqueado |
| `/location`        | Locais             | Bloqueado |
| `/work-order`      | Ordens de serviço | Liberado  |

## Segurança

* Nunca versione o `.env` nem o arquivo de credenciais do Firebase Admin. Adicione-os ao `.gitignore`.
* Esconder menus e botões no frontend é só experiência de uso. A autorização real é feita no backend.
* Alterações de perfil só têm efeito depois que o token do usuário é renovado. Para efeito imediato, use `revokeRefreshTokens(uid)`.

## Autor

Augusto Panis
