# 🛍️ ShopHub - E-commerce Moderno

Uma aplicação frontend completa e profissional em React para uma loja online, com funcionalidades avançadas incluindo paginação, ordenação, filtros de preço, sistema de favoritos, carrinho persistente, e muito mais!

## ✨ Principais Funcionalidades

### 🔍 Filtros e Busca Avançados
- **Filtro por Categoria**: Dropdown dinâmico com todas as categorias
- **Pesquisa em Tempo Real**: Busca por nome e descrição
- **Ordenação**: 6 opções (padrão, preço asc/desc, nome asc/desc, rating)
- **Filtro de Preço**: 5 intervalos predefinidos + botão limpar
- **Paginação**: 12 produtos por página com navegação intuitiva
- **Contadores**: Exibe quantidade de produtos filtrados

### ❤️ Sistema de Favoritos
- Adicionar/remover produtos com clique no ícone de coração
- Página dedicada para visualizar todos os favoritos
- Badge contador na navbar
- Persistência em localStorage
- Notificações toast ao adicionar/remover

### 🛒 Carrinho de Compras
- Adicionar/remover produtos com confirmação modal
- Alterar quantidade com botões + e -
- Modal de confirmação antes de remover item
- Cálculo automático de subtotal e total
- Persistência em localStorage
- Contador dinâmico na navbar
- Sincronização entre abas

### 📱 Interface Moderna
- **Design Dark Mode**: Tema escuro profissional
- **Glassmorphism Effects**: Efeitos de vidro fosco nos componentes
- **Animações Suaves**: Transições e hover effects
- **Skeleton Loading**: Carregamento com placeholder animado
- **Scroll To Top**: Botão que aparece ao descer
- **Footer Completo**: Links e redes sociais
- **Breadcrumbs**: Navegação automática (Home > Categoria > Produto)
- **Responsivo**: Mobile, tablet e desktop

### 🛡️ Confiabilidade
- **Error Boundary**: Captura erros de renderização
- **Cache de API**: TTL de 5 minutos
- **Retry Automático**: 3 tentativas em falhas
- **Validação PropTypes**: Segurança de tipos em dev
- **Timeout de API**: 10 segundos nas requisições

## 🎯 Stack Tecnológica

```
Frontend:
- React 19.2.0
- React Router DOM 7.11.0
- Vite 7.2.4 (Build tool)

Styling:
- Custom CSS com variáveis
- Glassmorphism & Animações

UI & Notificações:
- Lucide React (Ícones)
- React Hot Toast (Notificações)

API & Estado:
- Axios com interceptors
- Context API
- Custom Hooks

Validação:
- PropTypes
```

## 📁 Estrutura do Projeto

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

## 📄 Licença

MIT License - Use livremente

---

## 👨‍💻 Desenvolvido Com ❤️

**React 19** + **Vite** + Muita atenção aos detalhes

Compatível com Chrome, Firefox, Safari, Edge (versões modernas)

**Última atualização:** 2024
