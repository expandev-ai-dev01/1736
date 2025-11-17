# iSenhas Backend

Sistema de validação de senhas - Backend API com tRPC

## Descrição

Backend do sistema iSenhas que valida o nível de segurança de senhas através de análise completa de critérios de segurança.

## Tecnologias

- **Runtime**: Node.js 20.x LTS
- **Framework**: tRPC 11.6.0
- **Language**: TypeScript 5.9.3
- **Validation**: Zod 4.1.11
- **Server**: Express 4.18.2

## Estrutura do Projeto

```
src/
├── server/              # tRPC server configuration
│   ├── trpc.ts          # tRPC instance
│   ├── context.ts       # Request context
│   ├── middleware.ts    # Shared middleware
│   ├── routers/         # Feature routers
│   └── procedures/      # Procedure builders
├── schemas/             # Zod validation schemas
├── services/            # Business logic
├── middleware/          # Express/tRPC middleware
├── utils/               # Utility functions
├── constants/           # Application constants
├── instances/           # Service instances
├── tests/               # Test utilities
└── server.ts            # Application entry point
```

## Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start

# Testes
npm test
npm run test:watch
npm run test:coverage
```

## Endpoints

- **Health Check**: `GET /health`
- **tRPC API**: `POST /api/trpc`

## Variáveis de Ambiente

```env
NODE_ENV=development
PORT=3000
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

## Features

1. **Validar Força da Senha**: Análise completa de segurança com múltiplos critérios
2. **Exibir Nível de Segurança**: Classificação em categorias (fraca, média, forte, muito forte)
3. **Detectar Padrões Inseguros**: Identificação de sequências, datas, palavras comuns

## Desenvolvimento

O projeto segue os padrões estabelecidos em `backend_architecture_rpc.md` incluindo:

- Arquitetura tRPC com type-safety end-to-end
- Validação com Zod schemas
- Separação clara de responsabilidades
- Documentação TSDoc completa
- Testes colocados junto aos arquivos fonte

## Licença

Private
