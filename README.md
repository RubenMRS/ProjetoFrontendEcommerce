# 🛍️ ShopHub

**ShopHub** é uma aplicação de e-commerce frontend desenvolvida em React, focada em proporcionar uma experiência de compra fluida, moderna e visualmente agradável. Este projeto simula uma loja online completa, consumindo a API DummyJSON com otimizações de performance e uma interface cuidada.

> **Desenvolvido por:** Rúben Silva & Rui Areal
>
> **Contexto:** Projeto desenvolvido para a cadeira de Programação Web (Front-End)

---

## 🚀 Visão Geral

O objetivo deste projeto foi criar uma Single Page Application (SPA) robusta que não apenas lista produtos, mas oferece uma experiência de utilizador (UX) completa. Diferente de templates genéricos, o ShopHub implementa um design system próprio com tema "Pastel/Glassmorphism" e resolve problemas reais de consumo de API (como paginação e cache).

### O que torna este projeto único?
*   **Identidade Visual**: Uma paleta de cores pastel (Rosa, Menta, Lilás) com efeitos de vidro (glassmorphism), fugindo do padrão comum.
*   **Performance Real**: Implementação de cache local para requisições API e uso de `useMemo` para filtragem instantânea no frontend.
*   **Feedback ao Utilizador**: O utilizador nunca fica "no escuro". Existem estados de loading (Skeletons), mensagens de erro amigáveis, toasts para ações e modais de confirmação.

---

## ✨ Funcionalidades Detalhadas

### 1. Catálogo e Descoberta
*   **Landing Page Imersiva**: Secção Hero com animações CSS e scroll suave para a loja.
*   **Filtragem Inteligente**:
    *   *Pesquisa Global*: Busca por nome e descrição em todo o catálogo (não apenas na página atual).
    *   *Filtros Combinados*: Categoria + Preço + Texto funcionam em conjunto.
    *   *Ordenação*: 6 critérios, incluindo relevância e avaliação.
*   **Paginação Customizada**: Hook `usePagination` criado do zero para navegar por 12 itens/página.

### 2. Experiência de Compra (Carrinho)
*   **Persistência**: O carrinho sobrevive a recarregamentos de página (localStorage).
*   **Gestão de Quantidade**: Controles intuitivos (+/-) e cálculo automático de totais.
*   **Checkout Simulado**: Processo de finalização com feedback visual, loading states e limpeza automática do carrinho após "sucesso".
*   **Segurança**: Modais de confirmação antes de remover itens importantes.

### 3. Lista de Desejos (Favoritos)
*   **Acesso Rápido**: Botão de coração em cada card de produto.
*   **Gestão Centralizada**: Página dedicada para ver produtos guardados.
*   **Integração**: Adicione ao carrinho diretamente da lista de favoritos.

### 4. Arquitetura Técnica
*   **API Service Centralizado**: Camada de abstração sobre o Axios com:
    *   *Interceptores*: Para logs e tratamento de erros.
    *   *Retry Automático*: Tenta refazer pedidos falhados até 3 vezes.
    *   *Cache*: Evita chamadas repetidas à API num intervalo de 5 minutos.
*   **Custom Hooks**: Lógica separada da UI (`useCart`, `usePriceFilter`, `useSort`, `useDebounce`).

---

## 🛠️ Stack Tecnológica

*   **Core**: React 19, Vite
*   **Roteamento**: React Router DOM 7
*   **Estado Global**: Context API (CartContext, FavoritesContext)
*   **Estilos**: CSS Modules com Variáveis CSS (Design System próprio)
*   **Ícones**: Lucide React
*   **Notificações**: React Hot Toast
*   **Dados**: DummyJSON API

---

## 📁 Estrutura do Projeto

A organização segue as melhores práticas de separação de responsabilidades:

```
src/
├── components/
│   ├── Navbar.jsx              ← Navegação com badges
│   ├── ProductCard.jsx         ← Card com favoritos
│   ├── CartItem.jsx            ← Item do carrinho
│   ├── Modal.jsx               ← Modal reutilizável
│   ├── ErrorBoundary.jsx       ← Error boundary
│   ├── SkeletonLoading.jsx     ← Skeleton animado
│   ├── ScrollToTop.jsx         ← Botão scroll
│   ├── Breadcrumbs.jsx         ← Navegação breadcrumb
│   └── Footer.jsx              ← Footer com links
│
├── pages/
│   ├── Home.jsx                ← Listagem com filtros
│   ├── Cart.jsx                ← Página do carrinho
│   ├── ProductDetail.jsx       ← Detalhes do produto
│   └── Favorites.jsx           ← Página de favoritos
│
├── context/
│   ├── CartContext.jsx         ← Estado do carrinho
│   └── FavoritesContext.jsx    ← Estado de favoritos
│
├── hooks/
│   ├── useCart.js              ← Hook do carrinho
│   ├── useFavorites.js         ← Hook de favoritos
│   ├── usePagination.js        ← Paginação (12/página)
│   ├── useSort.js              ← 6 opções de sort
│   ├── usePriceFilter.js       ← Filtro de preço
│   ├── useDebounce.js          ← Debounce (300ms)
│   ├── useFetch.js             ← Custom fetch
│   └── useCart.js              ← Existing cart hook
│
├── services/
│   └── api.js                  ← API com cache/retry
│
├── constants.js                ← Configurações globais
├── modern.css                  ← Estilos principais
├── App.jsx                     ← App com routing
└── main.jsx                    ← Entry point
```

## 🚀 Como Usar

### Instalação
```bash
# Clone o repositório
git clone <seu-repositorio>
cd ECommerce

# Instale dependências
npm install

# Execute em desenvolvimento
npm run dev

# Abra http://localhost:5173 no navegador
```

### Comandos
```bash
npm run dev       # Dev server com HMR
npm run build     # Build otimizado
npm run preview   # Preview da build
npm run lint      # Lint do código
```

## 🎮 Como Usar a Aplicação

### Página Inicial
1. Veja todos os produtos em um grid responsivo
2. Use os filtros no topo para:
   - Selecionar categoria
   - Pesquisar por nome/descrição
   - Ordenar (preço, nome, rating)
   - Filtrar por intervalo de preço
3. Navegue entre páginas (12 produtos por página)
4. Clique no ícone ❤️ para adicionar aos favoritos

### Página de Detalhes
1. Clique em um produto para ver detalhes completos
2. Veja galeria de imagens
3. Veja breadcrumb de navegação
4. Clique "Adicionar ao Carrinho"

### Carrinho
1. Acesse via ícone na navbar
2. Veja todos os itens
3. Ajuste quantidade com +/-
4. Remova itens (modal de confirmação)
5. Veja total calculado automaticamente

### Favoritos
1. Clique no ícone ❤️ nos cards
2. Acesse via link na navbar
3. Gerencie seus favoritos

## 🎨 Design & Cores

```css
Paleta Principal:
- Indigo (#6366f1)
- Coral (#ec4899)
- Cyan (#06b6d4)
- Dark (#0f172a)
- Grisos neutros
```

**Features Visuais:**
- Gradients animados
- Shadow effects
- Smooth transitions
- Hover animations
- Mobile-first responsive

## 🔧 Custom Hooks

### usePagination(items)
Divide items em 12 por página com scroll suave.

### useSort(items)
6 opções de ordenação com itens já sorted.

### usePriceFilter(items)
Filtro dinâmico min/max com range automático.

### useDebounce(callback, delay)
Reduz chamadas em inputs (padrão 300ms).

### useFavorites()
Gerencia estado de favoritos com localStorage.

## 💾 Persistência

Dados salvos em localStorage:
- `cart`: Array de itens do carrinho
- `favorites`: Array de produtos favoritos

Sincronização automática entre abas do navegador.

## 🐛 Tratamento de Erros

- Error Boundary captura erros de renderização
- Toast notifications para feedback
- Mensagens descritivas de erro
- Fallback UI amigável
- Console logging em dev

## 📊 API Integration

**Base URL:** https://dummyjson.com

Endpoints utilizados:
- `GET /products`
- `GET /products/{id}`
- `GET /products/categories`
- `GET /products/category/{slug}`

**Features:**
- Cache com TTL de 5 minutos
- Retry automático (3 tentativas)
- Timeout de 10 segundos
- Request/response interceptors
- Logging para debug

## ⚡ Performance

- React.memo em ProductCard
- Custom hooks otimizados
- Debounce em inputs
- Skeleton loading
- Vite para builds rápidos
- HMR em desenvolvimento

## 🔐 Validações

- PropTypes em componentes
- Validação de dados da API
- Error handling robusto
- Fallbacks para dados indefinidos

## 📱 Responsividade

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

Grid adapta automaticamente com auto-fill.

## 🔮 Possíveis Expansões

- Autenticação de usuário
- Sistema de avaliações
- Checkout com pagamento
- Histórico de pedidos
- Recomendações AI
- Multi-idioma
- Dark/Light toggle
- PWA

## 👨‍💻 Desenvolvido Com ❤️

**React 19** + **Vite** + Muita atenção aos detalhes

Compatível com Chrome, Firefox, Safari, Edge (versões modernas)
