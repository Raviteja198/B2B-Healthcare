# B2B Healthcare Admin Dashboard

A modern, responsive admin dashboard application for managing healthcare operations. Built with React, TypeScript, and Redux Toolkit, this application provides a clean interface for monitoring key healthcare metrics including patients, doctors, appointments, and clinics.

## Features

- 🔐 **Authentication System** - Secure login with protected routes
- 📊 **Dashboard Overview** - Real-time metrics display for key healthcare indicators
- 🎨 **Modern UI** - Clean and responsive design using Radix UI components
- 🔄 **State Management** - Centralized state management with Redux Toolkit
- 🛡️ **Type Safety** - Full TypeScript support for better code reliability
- ⚡ **Fast Development** - Built with Vite for lightning-fast development experience

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Radix UI** - Accessible component primitives

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd "B2B Health Care"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Starts the development server. Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### `npm run build`
Builds the app for production to the `dist` folder. It correctly bundles React in production mode and optimizes the build for the best performance.

### `npm run preview`
Preview the production build locally before deploying.

### `npm run lint`
Runs ESLint to check for code quality and style issues.

## Project Structure

```
B2B Health Care/
├── src/
│   ├── app/
│   │   └── store.ts              # Redux store configuration
│   ├── components/
│   │   ├── DashboardCard.tsx     # Reusable dashboard card component
│   │   ├── Header.tsx            # Application header component
│   │   └── ProtectedRoute.tsx    # Route protection component
│   ├── data/
│   │   └── dashboardData.json    # Dashboard metrics data
│   ├── features/
│   │   └── auth/
│   │       └── authSlice.ts      # Authentication Redux slice
│   ├── pages/
│   │   ├── Dashboard.tsx         # Main dashboard page
│   │   └── Login.tsx             # Login page
│   ├── routes/
│   │   └── AppRoutes.tsx         # Application routing configuration
│   ├── App.tsx                   # Root component
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
└── vite.config.ts                # Vite configuration
```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Navigate to the login page and authenticate to access the dashboard.

3. Once logged in, you'll be redirected to the dashboard where you can view:
   - Total number of patients
   - Total number of doctors
   - Total appointments
   - Total clinics

## Development

The application uses:
- **Redux Toolkit** for managing authentication state
- **React Router** for navigation and route protection
- **Protected Routes** to ensure only authenticated users can access the dashboard

## Building for Production

To create a production build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready to be deployed to any static hosting service.

## License

This project is private and proprietary.
