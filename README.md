<div align="center">
  <img src="./src/assets/logo/logo.svg" alt="Vidya Logo" width="120" />
  <h1>Vidya Frontend Application</h1>
  <p><strong>A Modern, High-Performance, and Reactive User Interface</strong></p>
</div>

---

## 🚀 Project Overview

The **Vidya** frontend is a state-of-the-art Single Page Application (SPA) built on **Angular 22**. It delivers an aesthetically pleasing, highly responsive, and lightning-fast user experience. By heavily leveraging **NgRx** (Store, Effects, Signals) for robust state management and **PrimeNG** paired with **Tailwind CSS v4** for pixel-perfect theming, Vidya provides an intuitive platform for exploring articles, interacting with AI features, and seamless administration.

## 🛠️ Tech Stack

- **Framework**: Angular 22 (Standalone Components)
- **Language**: TypeScript
- **State Management**: NgRx (Store, Effects, Signals)
- **Styling & UI**: Tailwind CSS v4 + PrimeNG (PrimeUI Themes)
- **Icons**: PrimeIcons
- **Build Tooling**: Angular CLI + Vite (esbuild under the hood)
- **Testing**: Vitest & Jasmine/Karma

---

## ✨ Features

- **🎨 Modern Aesthetics:** Beautifully crafted layouts using custom PrimeNG themes, modern typography, and Tailwind utility classes.
- **📚 Article Hub:** Read, filter, and discover articles effortlessly with real-time reactive updates.
- **🛡️ Secure Authentication:** Full-featured Auth module bridging securely with the JWT-based backend.
- **👨‍💼 Admin Dashboard:** A dedicated and rich administrative interface for managing users and platform content.
- **⚡ Reactive Architecture:** Fully reactive state management using NgRx Signals and Store, ensuring zero UI lag.
- **🧩 Standalone Components:** Utilizing Angular's latest standalone architecture to minimize boilerplate and improve bundle size.

---

## 📂 Project Structure

```text
front-end/
├── src/
│   ├── app/
│   │   ├── core/           # Core singleton services, interceptors, and guards
│   │   ├── features/       # Feature modules (admin, articles, auth, unauthorized)
│   │   ├── layouts/        # Application shell layouts (sidebar, topbar, dashboard layout)
│   │   ├── shared/         # Reusable UI components, pipes, directives
│   │   ├── app.routes.ts   # Application routing definitions
│   │   └── app.config.ts   # App initialization and provider setup
│   ├── assets/
│   │   └── logo/           # Application branding assets (e.g., logo.svg)
│   ├── styles/             # Global Tailwind and PrimeNG style configurations
│   └── main.ts             # Application bootstrapper
├── tailwind.config.js      # Tailwind CSS configuration
└── package.json            # Dependencies and NPM scripts
```

---

## 📋 Prerequisites

Before you begin, ensure your local development environment meets the following criteria:
- **Node.js** (v20+ recommended)
- **npm** (v11+ based on lockfile)
- **Angular CLI** globally installed (`npm install -g @angular/cli`)

---

## ⚙️ Setup & Installation

1. **Navigate to the Frontend Directory:**
   ```bash
   cd front-end
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Ensure `src/environments/environment.ts` is configured with the correct backend API URL. For local development, it typically points to `http://localhost:3000`.

---

## 🏃‍♂️ Usage Guidelines (Development Server)

Start the Angular development server to view the application in your browser:

```bash
npm run start
```
*The application will automatically open or be available at `http://localhost:4200/`. The app will reload automatically if you change any of the source files.*

---

## 🛠️ Build & Linting

### Building for Production
To generate a production-ready, optimized build of the application:
```bash
npm run build
```
*The compiled output will be placed in the `dist/` directory, ready to be served by any static server (NGINX, Apache, Vercel, Netlify, etc.).*

### Linting
To run the ESLint-based linter and ensure code quality:
```bash
npm run lint
```

### Testing
Run the comprehensive suite of unit tests via Vitest:
```bash
npm run test
```

---

> Built with 🎨 by the Vidya Team.
