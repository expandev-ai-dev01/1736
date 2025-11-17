# iSenhas - Sistema de Validação de Senhas

Sistema de validação de senhas onde o usuário coloca a senha e o sistema valida o nível de segurança dela.

## Funcionalidades

- **Validar Força da Senha**: Análise completa de segurança avaliando comprimento, caracteres especiais, números, letras maiúsculas e minúsculas
- **Exibir Nível de Segurança**: Indicadores visuais como barras de progresso coloridas e badges
- **Detectar Padrões Inseguros**: Identificação de sequências numéricas, datas comuns, palavras do dicionário e combinações previsíveis

## Tecnologias

- React 19.2.0
- TypeScript 5.6.3
- Vite 5.4.11
- TailwindCSS 3.4.14
- React Router DOM 7.9.3
- TanStack Query 5.90.2
- Zustand 5.0.8
- React Hook Form 7.63.0
- Zod 4.1.11

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## Estrutura do Projeto

```
src/
├── app/              # Configuração da aplicação
├── assets/           # Arquivos estáticos
├── core/             # Componentes e utilitários compartilhados
├── domain/           # Domínios de negócio
└── pages/            # Páginas da aplicação
```