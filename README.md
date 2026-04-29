# Print Shop Clone

A modern, full-featured print shop web application built with React, TypeScript, and Tailwind CSS. This application provides a complete e-commerce experience for printing services, including product browsing, custom product details, portfolio showcase, resource library, and customer support pages.

## 🖼️ Screenshots

### Home Page
![Home Page](![alt text](image.png))
*Clean and intuitive landing page showcasing featured products and services.*

---


## ✨ Features

- **Product Catalog** - Browse and explore printing products with detailed information
- **Custom Routing** - Dynamic product pages with SEO-friendly slugs
- **Portfolio Gallery** - Showcase completed projects and customer work
- **Resource Library** - Access guides, templates, and helpful materials
- **Service Pages** - Detailed information about available printing services
- **ETA Tracking** - Estimated turnaround times for orders
- **Contact Forms** - Easy customer communication channels
- **Guarantee & Returns** - Transparent policy pages for customer trust
- **Responsive Design** - Fully responsive across all device sizes
- **Modern UI** - Built with shadcn-ui components and Tailwind CSS
- **Type Safety** - Full TypeScript support for robust development

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | [React](https://react.dev/) 18.3 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) 5.8 |
| **Build Tool** | [Vite](https://vitejs.dev/) 5.4 |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) 3.4 |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) |
| **Routing** | [React Router](https://reactrouter.com/) 6.30 |
| **State Management** | [TanStack Query](https://tanstack.com/query) 5.83 |
| **Forms** | [React Hook Form](https://react-hook-form.com/) 7.61 + [Zod](https://zod.dev/) 3.25 |
| **Charts** | [Recharts](https://recharts.org/) 2.15 |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) 12.34 |
| **PDF Handling** | [React-PDF](https://github.com/wojtekmaj/react-pdf) 9.1 |
| **Testing** | [Vitest](https://vitest.dev/) 3.2 + [Testing Library](https://testing-library.com/) |
| **Linting** | [ESLint](https://eslint.org/) 9.32 |
| **Package Manager** | [pnpm](https://pnpm.io/) |

## 📦 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **pnpm** - Install globally: `npm install -g pnpm`

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/engsiam/ThoseGuysPrint
   cd print-shop-clone
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   ```

4. **Open in your browser**
   
   Navigate to `http://localhost:5173` to view the application.

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with hot-reload |
| `pnpm build` | Build for production |
| `pnpm build:dev` | Build for development |
| `pnpm preview` | Preview production build locally |
| `pnpm test` | Run test suite |
| `pnpm test:watch` | Run tests in watch mode |
| `pnpm lint` | Lint code with ESLint |
| `pnpm sitemap` | Generate sitemap |

## 📂 Project Structure

```
print-shop-clone/
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Application pages/routes
│   │   ├── Index.tsx       # Home page
│   │   ├── AboutUs.tsx     # About page
│   │   ├── Services.tsx    # Services page
│   │   ├── Portfolio.tsx   # Portfolio gallery
│   │   ├── Resources.tsx   # Resources library
│   │   ├── Contact.tsx     # Contact page
│   │   ├── ETA.tsx         # ETA tracking
│   │   ├── ProductDetails.tsx  # Dynamic product pages
│   │   ├── Guarantee.tsx   # Guarantee policy
│   │   └── ReturnPolicy.tsx # Return policy
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility libraries
│   ├── data/           # Static data files
│   └── App.tsx         # Main application component
├── public/             # Static assets
├── screenshots/        # README screenshots
├── index.html          # Entry HTML file
├── vite.config.ts      # Vite configuration
├── tailwind.config.ts  # Tailwind configuration
└── tsconfig.json       # TypeScript configuration
```

## 🌐 Application Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with featured content |
| `/about` | About Us | Company information and mission |
| `/services` | Services | Available printing services |
| `/portfolio` | Portfolio | Showcase of completed work |
| `/resources` | Resources | Guides and materials |
| `/contact` | Contact | Contact form and information |
| `/eta` | ETA | Turnaround time estimates |
| `/:productSlug` | Product Details | Dynamic product pages |
| `/guarantee` | Guarantee | Quality guarantee policy |
| `/return-policy` | Return Policy | Returns and refunds |
| `/mockupage` | Mockup Page | Design mockup tool |
| `/allresources` | All Resources | Complete resource library |

## 🚀 Deployment

### Build for Production

```bash
pnpm build
```

The production-ready files will be generated in the `dist/` directory.

### Deploy to Vercel

```bash
vercel deploy
```

### Deploy to Netlify

```bash
netlify deploy --prod
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Made with React, TypeScript, and Tailwind CSS
# ThoseGuysPrint
