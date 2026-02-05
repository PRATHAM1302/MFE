# Setup Instructions

## Prerequisites

Before running the microfrontend application, you need to install Node.js and a package manager.

### Step 1: Install Node.js

1. Download Node.js from https://nodejs.org/ (LTS version recommended)
2. Install it with default settings
3. Restart your terminal/IDE after installation

### Step 2: Verify Installation

Open a new terminal and run:
```bash
node --version
npm --version
```

You should see version numbers for both commands.

### Step 3: Install pnpm (Recommended)

```bash
npm install -g pnpm
```

Or use npm workspaces (already configured in package.json).

### Step 4: Install Dependencies

From the project root (`d:\L&T FINANCE\MFE`):

```bash
npm install
```

Or with pnpm:
```bash
pnpm install
```

### Step 5: Build Shared Packages

```bash
cd packages/ui
npm run build
cd ../core
npm run build
cd ../router
npm run build
cd ../..
```

### Step 6: Start Development Servers

You need to run each app in a separate terminal:

**Terminal 1 - Shell App:**
```bash
cd apps/shell
npm run dev
```

**Terminal 2 - Auth MFE:**
```bash
cd apps/auth-mfe
npm run dev
```

**Terminal 3 - Dashboard MFE:**
```bash
cd apps/dashboard-mfe
npm run dev
```

**Terminal 4 - Loans MFE:**
```bash
cd apps/loans-mfe
npm run dev
```

### Step 7: Access the Application

Once all servers are running, open your browser and navigate to:
**http://localhost:3000**

The shell app will automatically load the microfrontends from their respective ports.

## Troubleshooting

- **Port already in use**: Change the port in the respective `vite.config.ts` file
- **Module not found**: Make sure you've built the shared packages first
- **CORS errors**: Ensure all dev servers are running and ports match the configuration
