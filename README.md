# AppBarber - SaaS Multi-tenant para Gestão de Barbearias

Sistema completo de gestão para barbearias com funcionalidades avançadas de agendamento, lembretes, campanhas, gestão financeira e muito mais.

## 🚀 Tecnologias

- **Backend**: Node.js 20 + TypeScript + NestJS + Prisma + PostgreSQL + Redis + BullMQ
- **Frontend Web**: Next.js 14 + React 18 + TanStack Query + Tailwind CSS + shadcn/ui
- **Mobile**: Expo + React Native + Expo Router
- **Monorepo**: TurboRepo + Yarn Workspaces
- **Containerização**: Docker + Docker Compose

## 📦 Estrutura do Projeto

```
appbarber-monorepo/
├── apps/
│   ├── api/              # Backend NestJS
│   ├── web/              # Admin Web (Next.js)
│   └── mobile/           # App Mobile (Expo)
├── packages/
│   ├── ui/               # Componentes compartilhados
│   ├── sdk/              # SDK para APIs
│   ├── config/           # Configurações ESLint/TypeScript
│   └── database/         # Prisma schema e migrations
├── docker-compose.yml    # Serviços (PostgreSQL, Redis, MailHog)
└── turbo.json           # Pipeline do TurboRepo
```

## 🏃 Como Executar

### Pré-requisitos

- Node.js 20+
- Yarn 1.22+
- Docker & Docker Compose

### 1. Clone e Instale Dependências

```bash
git clone <repository-url>
cd BarberIA
cp .env.example .env
yarn install
```

### 2. Suba os Serviços com Docker

```bash
yarn docker:up
```

### 3. Execute Migrações e Seeds

```bash
yarn db:migrate
yarn db:seed
```

### 4. Inicie Todos os Apps

```bash
yarn dev
```

### Acesso aos Serviços

- **Admin Web**: http://localhost:3000
- **API**: http://localhost:3001
- **API Docs (Swagger)**: http://localhost:3001/api/docs
- **MailHog (Email Dev)**: http://localhost:8025
- **Mobile**: Expo DevTools no terminal

### Usuário Demo

- **Email**: admin@demo.com
- **Senha**: admin123

## 🎯 Funcionalidades Principais

### ✅ MVP Essencial

- [x] **Multi-tenancy**: Isolamento por organização
- [x] **Autenticação**: JWT + Refresh Token + RBAC
- [x] **Agendamentos**: Sistema completo com validações
- [x] **Lembretes**: Push, Email, SMS automatizados
- [x] **Lista de Espera**: Notificação automática
- [x] **Comandas**: Sistema de vendas e consumo

### 🔄 Módulos Avançados

- [ ] **Campanhas**: Segmentação e envio massivo
- [ ] **Gestão Financeira**: Caixa, contas a pagar/receber
- [ ] **Estoque**: Controle completo com alertas
- [ ] **Comissões**: Cálculo automático para profissionais
- [ ] **Relatórios**: Dashboards gerenciais
- [ ] **Fidelidade**: Programa de pontos
- [ ] **Clube VIP**: Tiers com descontos
- [ ] **Site Público**: Landing page + Widget booking
- [ ] **Pagamento Online**: PIX + Cartão (Stripe/PagarMe)
- [ ] **Rede Social**: Antes/Depois com profissionais

## 🧪 Testes

```bash
# Todos os testes
yarn test

# Testes unitários
yarn test:unit

# Testes de integração
yarn test:integration

# Testes E2E
yarn test:e2e
```

## 🚀 Deploy

### Docker Production

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Variáveis de Ambiente

Consulte `.env.example` para todas as variáveis necessárias.

## 📊 Arquitetura

### Backend (NestJS)

```
src/
├── auth/           # Autenticação e autorização
├── organizations/  # Multi-tenancy
├── appointments/   # Agendamentos
├── notifications/  # Sistema de notificações
├── workers/        # Jobs e filas (BullMQ)
├── shared/         # Utilities, guards, decorators
└── database/       # Prisma client e migrations
```

### Frontend Web (Next.js)

```
src/
├── app/            # App Router (Next.js 14)
├── components/     # Componentes React
├── hooks/          # Custom hooks
├── lib/            # Utilities e configurações
└── types/          # Tipos TypeScript
```

### Mobile (Expo)

```
src/
├── app/            # Expo Router
├── components/     # Componentes React Native
├── hooks/          # Custom hooks
├── services/       # API calls
└── types/          # Tipos TypeScript
```

## 🔒 Segurança

- **HTTPS**: Assumido atrás de proxy
- **JWT**: Access + Refresh tokens
- **CORS**: Configurado adequadamente
- **Rate Limiting**: Proteção contra abuse
- **Helmet**: Headers de segurança
- **Validação**: Zod em todas as rotas
- **LGPD**: Consentimento e opt-out
- **Auditoria**: Log completo de ações

## 📝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/amazing-feature`)
3. Commit suas mudanças (`git commit -m 'Add amazing feature'`)
4. Push para a branch (`git push origin feature/amazing-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🆘 Suporte

Para dúvidas e suporte:
- 📧 Email: suporte@appbarber.com
- 💬 Discord: [AppBarber Community]
- 📖 Documentação: [docs.appbarber.com]