# HEIKO SPORTS — Setup Guide

## 🚀 Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Copiar variáveis de ambiente
cp .env.local.example .env.local

# 3. Preencher as variáveis no .env.local (ver abaixo)

# 4. Rodar o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

---

## 🛍️ Conectando ao Shopify

### 1. Criar uma Shopify App (Headless)

1. Acesse **Admin Shopify** → Apps → Develop Apps
2. Clique em **Create an app**
3. Vá em **Configure Storefront API scopes** e habilite:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`
   - `unauthenticated_write_customers`
   - `unauthenticated_read_customer_tags`
4. Clique em **Save** e depois em **Install app**
5. Copie o **Storefront API access token**

### 2. Preencher o .env.local

```env
SHOPIFY_STORE_DOMAIN=heiko-sports.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=seu-token-aqui
SHOPIFY_API_VERSION=2024-07
NEXT_PUBLIC_SITE_URL=https://sports.heiko.store
NEXT_PUBLIC_SHOPIFY_DOMAIN=heiko-sports.myshopify.com
```

### 3. Criar Coleções no Shopify

Crie as seguintes coleções (handles exatos):
- `tokon` — Coleção Tōkon (闘魂)
- `sumo` — Coleção Sumō (相撲)
- `villain` — Villain Drop (悪)
- `budo` — Arte Marcial (武道)
- `t-shirts` — Todas as camisetas
- `hoodies` — Todos os hoodies

### 4. Tags de produto

Use estas tags nos produtos para ativar badges automáticos:
- `novo` → badge vermelho "Novo"
- `limitado` → badge dourado "Limitado"
- `bestseller` → badge branco "Mais Vendido"

---

## ☁️ Deploy na Vercel

### Via CLI

```bash
npm i -g vercel
vercel deploy
```

### Via GitHub

1. Push o projeto para o GitHub
2. Acesse [vercel.com](https://vercel.com) → Import Project
3. Selecione o repositório
4. Adicione as variáveis de ambiente no painel da Vercel
5. Deploy!

### Variáveis de ambiente na Vercel

No painel da Vercel → Project → Settings → Environment Variables, adicione:
- `SHOPIFY_STORE_DOMAIN`
- `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- `SHOPIFY_API_VERSION`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SHOPIFY_DOMAIN`

---

## 📁 Estrutura do Projeto

```
heiko-sports/
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout (Navbar, Footer, Cart)
│   ├── page.tsx              # Homepage
│   ├── globals.css           # Estilos globais + Tailwind
│   ├── not-found.tsx         # Página 404
│   ├── products/
│   │   ├── page.tsx          # Catálogo de produtos
│   │   └── [handle]/page.tsx # Página de produto individual
│   └── collections/
│       └── [handle]/page.tsx # Página de coleção
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx        # Navegação sticky + mobile menu
│   │   ├── Footer.tsx        # Rodapé completo
│   │   └── CartDrawer.tsx    # Carrinho lateral (drawer)
│   ├── sections/
│   │   ├── Hero.tsx          # Seção hero da homepage
│   │   ├── Marquee.tsx       # Faixa animada
│   │   ├── Categories.tsx    # Grid de coleções
│   │   ├── ProductGrid.tsx   # Grade de produtos
│   │   ├── FeatureBanner.tsx # Banner de filosofia da marca
│   │   └── Newsletter.tsx    # Formulário de newsletter
│   └── ui/
│       └── ProductCard.tsx   # Card de produto reutilizável
├── lib/
│   ├── shopify/
│   │   ├── client.ts         # ✨ Shopify Storefront API client
│   │   ├── queries.ts        # GraphQL queries & mutations
│   │   └── index.ts          # Re-exports
│   ├── context/
│   │   └── CartContext.tsx   # ✨ Cart state (React Context)
│   └── utils.ts              # Helpers (formatPrice, cn, etc.)
├── types/
│   └── shopify.ts            # TypeScript types completos
├── .env.local.example        # Template de variáveis de ambiente
├── vercel.json               # Configuração de deploy
├── next.config.ts            # Next.js config
├── tailwind.config.ts        # Tailwind (design tokens Heiko)
└── tsconfig.json             # TypeScript config
```

---

## 🔧 Próximos passos sugeridos

- [ ] Adicionar autenticação de clientes (Shopify Customer API)
- [ ] Integrar newsletter com Klaviyo ou Mailchimp
- [ ] Implementar busca com predictive search
- [ ] Adicionar página de tamanhos (`/sizing`)
- [ ] Implementar webhooks Shopify para ISR
- [ ] Adicionar Google Analytics / Meta Pixel
- [ ] Internacionalização (pt-BR / en)
- [ ] Programa de fidelidade
