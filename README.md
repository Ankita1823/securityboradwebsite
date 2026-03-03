# Security Dashboard

A modern, platform-agnostic security dashboard built with Next.js 15, Shadcn UI, and Tailwind CSS.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.17 or later recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)

### Installation

1. Install dependencies:
   ```bash
   pnpm install
   ```
   _Note: If you don't have pnpm installed, you can use `npm install`, but `pnpm` is recommended as a lockfile is already provided._

### Running the Development Server

To run the site in development mode:

```bash
npm run dev
```

**Note for Windows Users:**
If you encounter "Insufficient system resources" errors, the `npm run dev` script is pre-configured to use the `--webpack` flag for better stability on Windows.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To start the production server:

```bash
npm run start
```

## Running in VS Code

This project is optimized for VS Code:

1. Open the project folder in VS Code.
2. Go to the **Run and Debug** view (`Ctrl+Shift+D`).
3. Select **"Next.js: Debug Dev"** from the dropdown.
4. Press **F5** to start the development server with debugging enabled.

## Features

- **Real-time Filtering**: Filter scans by status (Completed, Running, Failed).
- **Dynamic Columns**: Toggle visibility of table columns.
- **New Scan**: Quickly initiate new security scans via a user-friendly dialog.
- **Responsive Design**: Fully optimized for desktop and mobile views.
- **Dark Mode**: Support for light and dark themes.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Components**: Shadcn UI (Radix UI)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks & Memoization
