# L&T Finance Microfrontend Architecture

A React microfrontend architecture built with Vite, Webpack Module Federation, and a monorepo structure.

## Architecture Overview

This monorepo implements a microfrontend architecture where:

- **Shell App** (`apps/shell`) - The host/container application that owns global layout, routing, and authentication context
- **Auth MFE** (`apps/auth-mfe`) - Handles authentication flows (login, register, forgot password)
- **Dashboard MFE** (`apps/dashboard-mfe`) - Displays user dashboard, activity, and profile
- **Loans MFE** (`apps/loans-mfe`) - Manages loan listings, details, and applications

### Shared Packages

- **`@mfe/ui`** - Shared design system components (Button, Input, Layout, Typography, Theme)
- **`@mfe/core`** - Core utilities (API client, Auth context, configuration)
- **`@mfe/router`** - Routing helpers and utilities

## Technology Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Webpack Module Federation** (via `@originjs/vite-plugin-federation`)
- **React Router v6** for routing
- **Material UI (MUI)** for styling and components
- **npm workspaces** for monorepo management

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Install dependencies (from repo root):
```bash
npm install
```

2. No separate build step needed for shared packages—they are consumed via source in development.

### Development

Run all apps (builds MFEs, then starts preview servers + shell) in a single terminal:

```bash
npm run dev
```

Then open **http://localhost:3000**. The script builds the three MFEs, runs their preview servers (ports 3001–3003), and the shell in dev mode (port 3000).

### Accessing the Application

Once the dev script is running, go to http://localhost:3000. The shell app loads and dynamically imports the microfrontends.

## Project Structure

```
.
├── apps/
│   ├── shell/              # Host/container application
│   ├── auth-mfe/           # Authentication microfrontend
│   ├── dashboard-mfe/      # Dashboard microfrontend
│   └── loans-mfe/          # Loans microfrontend
├── packages/
│   ├── ui/                 # Shared UI components
│   ├── core/               # Core utilities and API client
│   └── router/             # Routing helpers
├── package.json            # Root workspace configuration
├── tsconfig.base.json      # Shared TypeScript config
└── README.md
```

## Module Federation Configuration

### Shell App (Host)

The shell app is configured as the Module Federation host in `apps/shell/vite.config.ts`:

- **Remotes**: References `auth_mfe`, `dashboard_mfe`, and `loans_mfe`
- **Shared**: React, React DOM, and React Router are shared as singletons

### Microfrontends (Remotes)

Each MFE is configured as a remote in their respective `vite.config.ts`:

- **Exposes**: Route components (e.g., `./AuthRoutes`, `./DashboardRoutes`)
- **Shared**: Same shared dependencies as the shell for consistency

## Routing Architecture

The shell app owns top-level routing:

- `/login/*` → Loads `AuthRoutes` from `auth-mfe`
- `/dashboard/*` → Loads `DashboardRoutes` from `dashboard-mfe` (protected)
- `/loans/*` → Loads `LoansRoutes` from `loans-mfe` (protected)

Each MFE handles its own sub-routes relative to the shell's route path.

## Authentication

Authentication is managed at the shell level via `AuthContext` from `@mfe/core`:

- The `AuthProvider` wraps the entire application in the shell
- All microfrontends can access auth state via `useAuth()` hook
- Protected routes redirect to `/login` if not authenticated

## Adding a New Microfrontend

To add a new microfrontend:

1. **Create the MFE app:**
   ```bash
   cd apps
   # Create new directory and scaffold Vite + React app
   ```

2. **Configure Module Federation** in `vite.config.ts`:
   ```typescript
   federation({
     name: "your_mfe_name",
     filename: "remoteEntry.js",
     exposes: {
       "./YourRoutes": "./src/routes/YourRoutes",
     },
     shared: { /* same as other MFEs */ }
   })
   ```

3. **Create route component** (`src/routes/YourRoutes.tsx`) that exports a React component with Routes

4. **Register remote in shell** (`apps/shell/vite.config.ts`):
   ```typescript
   remotes: {
     // ... existing remotes
     your_mfe: "http://localhost:3004/assets/remoteEntry.js"
   }
   ```

5. **Add route in shell** (`apps/shell/src/App.tsx`):
   ```typescript
   const YourRoutes = lazy(() => import("your_mfe/YourRoutes"));
   // Add route in Routes component
   ```

6. **Update environment variables** for production deployment URLs

## Building for Production

Build all MFEs and workspaces:

```bash
npm run build:mfe
npm run build
```

Each app builds independently:
- Shell app: `apps/shell/dist/`
- Auth MFE: `apps/auth-mfe/dist/`
- Dashboard MFE: `apps/dashboard-mfe/dist/`
- Loans MFE: `apps/loans-mfe/dist/`

### Deployment

Each microfrontend can be deployed independently:

1. Build each MFE separately
2. Deploy each `dist/` folder to a static hosting service (CDN, S3, etc.)
3. Update the shell's environment variables with production URLs for each remote
4. Deploy the shell app with the updated remote URLs

The shell app will dynamically load remote microfrontends at runtime based on the configured URLs.

## Environment Variables

Create `.env` files in each app directory based on `.env.example`:

- `VITE_API_BASE_URL` - Backend API base URL
- `VITE_MFE_*_URL` - Remote MFE URLs (shell app only)

## Cross-MFE Communication

- **Shared State**: Use `AuthContext` from `@mfe/core` for authentication state
- **Navigation**: Use React Router hooks (`useNavigate`, `useLocation`) - the shell's router instance is shared
- **Events**: For shell-level actions, define typed callbacks in `@mfe/core` (e.g., `ShellEvents` interface)

## Development Tips

- Hot Module Replacement (HMR) works within each MFE independently
- Changes to shared packages require rebuilding them
- Use browser DevTools Network tab to verify remote loading
- Check browser console for Module Federation loading errors

## Troubleshooting

**Remote not loading:**
- Verify the remote MFE dev server is running
- Check CORS settings in vite.config.ts
- Verify remote URL matches the actual dev server port

**Shared dependency conflicts:**
- Ensure all MFEs use the same versions of shared dependencies
- Check Module Federation `shared` configuration matches across all apps

**Routing issues:**
- Verify route paths match between shell and MFE
- Check that MFE routes are relative to the shell's route path

## License

Private - L&T Finance
