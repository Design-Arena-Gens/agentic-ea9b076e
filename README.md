# COSMOS Frontend

Sistema de Monitoramento de Satélites e Conjunções - Interface Web

## 🚀 Tecnologias

- **React 19** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **TanStack Query** - Gerenciamento de dados
- **Zustand** - Estado global
- **React Hook Form** + **Zod** - Formulários e validação
- **Framer Motion** - Animações
- **Recharts** - Gráficos
- **Lucide React** - Ícones

## 📦 Instalação

```bash
npm install
```

## 🔧 Configuração

Crie um arquivo `.env` baseado no `.env.example`:

```bash
VITE_API_BASE_URL=http://localhost:8000
VITE_WS_BASE_URL=ws://localhost:8000
```

## 🏃 Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em `http://localhost:3000`

## 🧪 Testes

### Testes Unitários (Vitest + Testing Library)

```bash
npm run test          # Executar testes
npm run test:watch    # Modo watch
```

### Testes E2E (Playwright)

```bash
npm run test:e2e
```

## 🏗️ Build

```bash
npm run build
npm run preview  # Preview da build
```

## 🐳 Docker

```bash
docker build -t cosmos-frontend .
docker run -p 80:80 cosmos-frontend
```

## 📁 Estrutura do Projeto

```
src/
├── api/              # Hooks de dados (TanStack Query)
│   ├── auth.ts
│   ├── satellites.ts
│   └── conjunctions.ts
├── components/       # Componentes reutilizáveis
│   ├── Sidebar.tsx
│   ├── Topbar.tsx
│   ├── KpiCard.tsx
│   ├── Modal.tsx
│   ├── Badge.tsx
│   ├── Toast.tsx
│   └── LoadingSkeleton.tsx
├── features/         # Features organizadas por domínio
│   ├── auth/
│   ├── dashboard/
│   ├── satellites/
│   ├── conjunctions/
│   ├── maneuvers/
│   └── settings/
├── hooks/            # Hooks customizados
│   └── useWebSocket.ts
├── store/            # Zustand stores
│   └── uiStore.ts
├── types/            # TypeScript types
│   └── index.ts
├── utils/            # Utilitários
│   ├── api.ts
│   └── format.ts
├── App.tsx           # Componente principal
└── main.tsx          # Entry point
```

## 🎨 Features

### ✅ Implementadas

- **Dashboard**: KPIs, gráficos e lista de conjunções
- **Catálogo de Satélites**: Busca, filtros e paginação
- **Conjunções**: Lista completa com filtros avançados e exportação CSV
- **Detalhes de Conjunção**: Métricas, TLEs, histórico e gráficos
- **Simulação de Manobras**: Formulário interativo com resultados detalhados
- **WebSocket**: Atualizações em tempo real
- **Auth**: Login/signup com JWT
- **Tema escuro**: Design profissional azul-marinho + preto

### 🔄 Em Desenvolvimento

- Histórico completo de manobras
- Configurações de perfil e notificações
- Integrações (Slack, webhook)

## 🌐 API Endpoints

### Autenticação
- `POST /api/auth/login/` - Login
- `POST /api/auth/logout/` - Logout
- `POST /api/auth/refresh/` - Refresh token
- `GET /api/auth/users/me/` - Usuário atual

### Satélites
- `GET /api/satellites/` - Lista de satélites
- `GET /api/satellites/:id/` - Detalhes do satélite

### Conjunções
- `GET /api/conjunctions/` - Lista de conjunções
- `GET /api/conjunctions/:id/` - Detalhes da conjunção
- `GET /api/conjunctions/:id/history/` - Histórico
- `POST /api/conjunctions/:id/simulate_maneuver/` - Simular manobra

### WebSocket
- `ws://host/ws/conjunctions/` - Atualizações em tempo real

## ♿ Acessibilidade

- WCAG AA compliant
- Navegação por teclado
- ARIA labels e roles
- Contraste adequado
- Focus indicators
- Screen reader support

## 🔒 Segurança

- JWT Authentication
- HttpOnly cookies
- CSRF protection
- XSS prevention
- Content Security Policy headers (nginx)

## 📊 CI/CD

GitHub Actions pipeline incluído:
- Lint (ESLint)
- Type check (TypeScript)
- Testes unitários (Vitest)
- Testes E2E (Playwright)
- Build

## 🚢 Deploy

### Vercel (Recomendado)

```bash
npm install -g vercel
vercel
```

### Outros

O build gera arquivos estáticos em `dist/` que podem ser servidos por qualquer servidor web.

## 📝 Checklist de PR

- [ ] Código testado localmente
- [ ] Testes unitários passando
- [ ] Testes E2E passando
- [ ] Lint sem erros
- [ ] TypeScript sem erros
- [ ] Build bem-sucedido
- [ ] Acessibilidade verificada
- [ ] Documentação atualizada

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é proprietário e confidencial.

---

**COSMOS** - Sistema de Monitoramento de Satélites
