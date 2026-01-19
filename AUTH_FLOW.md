# Fluxo de Autenticação

## Visão Geral

Este documento descreve o fluxo de autenticação implementado na aplicação.

## Funcionalidades Implementadas

### 1. **Proteção de Rotas**
- Usuários não autenticados são automaticamente redirecionados para `/login`
- Usuários autenticados são redirecionados para `/(tabs)` quando tentam acessar login/register
- Implementado via `useConvexAuth` e `useSegments` no `_layout.tsx`

### 2. **Tela de Login** (`/login`)
- Campos: Email e Senha
- Validação de campos obrigatórios
- Toggle de visibilidade de senha (ícone de olho)
- Mensagens de erro estilizadas com ícone
- Link para "Esqueceu sua senha?" (placeholder)
- Link para criar nova conta (navega para `/register`)
- Estados de loading durante autenticação

### 3. **Tela de Registro** (`/register`)
- Campos: Nome, Email, Senha e Confirmação de Senha
- Validações:
  - Todos os campos obrigatórios
  - Email válido
  - Senha mínima de 6 caracteres
  - Confirmação de senha deve coincidir
- Toggle de visibilidade para ambos campos de senha
- Mensagens de erro descritivas
- Link para voltar ao login
- Estados de loading durante criação de conta

### 4. **Botão de Sign Out**
- Localizado na tela de configurações (`/settings`)
- Confirmação via Alert Dialog antes de sair
- Redireciona para `/login` após logout
- Estilizado como botão destrutivo (vermelho)

### 5. **Componentes Reutilizáveis**
- **Loading**: Componente de carregamento com animação e mensagem opcional
- **ErrorMessage**: Componente para exibir erros em formulários com ícone de alerta

## Estrutura de Arquivos

```
app/
├── _layout.tsx              # Proteção de rotas e navegação principal
├── index.tsx                # Ponto de entrada que redireciona baseado em autenticação
├── login.tsx                # Tela de login
├── register.tsx             # Tela de registro
└── (tabs)/
    └── settings.tsx         # Configurações com botão de logout

components/
├── Loading.tsx              # Componente de loading
└── ErrorMessage.tsx         # Componente de mensagem de erro
```

## Fluxo de Navegação

```
Início (index.tsx)
    ↓
    ├─→ Autenticado? → /(tabs)
    └─→ Não Autenticado? → /login
              ↓
              ├─→ Login bem-sucedido → /(tabs)
              └─→ "Criar conta" → /register
                        ↓
                        └─→ Registro bem-sucedido → /(tabs)

/(tabs)/settings
    ↓
    "Sair da Conta" → Confirmação → /login
```

## Tecnologias Utilizadas

- **Convex Auth**: Sistema de autenticação
- **Expo Router**: Navegação baseada em sistema de arquivos
- **React Native**: Framework mobile
- **NativeWind**: Estilização com Tailwind CSS
- **Lucide React Native**: Ícones

## Melhorias Futuras

1. Implementar recuperação de senha
2. Adicionar autenticação social (Google, Apple, etc.)
3. Implementar verificação de email
4. Adicionar feedback visual para força de senha
5. Implementar biometria (Face ID / Touch ID)
6. Adicionar opção "Lembrar-me"
