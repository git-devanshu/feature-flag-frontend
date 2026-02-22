# Feature Flag Management Platform

A modern React.js application for managing feature flags with JWT authentication, Context API state management, and React Router navigation.

## Features

- 🔐 **JWT Authentication** - Secure authentication with JWT tokens stored in localStorage
- 🎯 **Context API** - State management without Redux
- 🧭 **React Router** - Client-side routing and navigation
- 📦 **API Service Layer** - Axios-based API service with interceptors
- 🎨 **Modern UI** - Clean and responsive user interface
- 🔒 **Protected Routes** - Route protection for authenticated users
- 📝 **TypeScript Definitions** - Type definitions for all data models

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.jsx      # Main layout with navigation
│   └── ProtectedRoute.jsx  # Route protection component
├── contexts/           # React Context providers
│   └── AuthContext.jsx # Authentication context
├── hooks/              # Custom React hooks
│   └── useAuth.js      # Authentication hook
├── pages/              # Page components
│   ├── Login.jsx       # Login page
│   ├── Register.jsx    # Registration page
│   ├── Dashboard.jsx   # Dashboard page
│   ├── Projects.jsx    # Projects list page
│   └── ProjectDetail.jsx  # Project detail page
├── services/           # API service layer
│   ├── api.js          # Axios instance and interceptors
│   ├── authService.js  # Authentication service
│   ├── projectService.js  # Project service
│   ├── flagService.js  # Feature flag service
│   ├── environmentService.js  # Environment service
│   └── ruleService.js  # Rule service
├── types/              # TypeScript type definitions
│   └── index.d.ts      # Type definitions for all models
├── App.jsx             # Main App component
├── main.jsx            # Application entry point
└── index.css           # Global styles
```

## Type Definitions

The project includes TypeScript definition files (`.d.ts`) for:

- **User** - User account information
- **Project** - Project entity
- **Environment** - Environment configuration
- **Flag** - Feature flag entity
- **Rule** - Feature flag rule with conditions
- **RuleCondition** - Rule condition definition

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API URL:**
   Create a `.env` file in the root directory:
   ```
   VITE_API_BASE_URL=http://localhost:3000/api
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## API Integration

The application expects a REST API with the following endpoints:

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Environments
- `GET /api/projects/:id/environments` - Get environments by project
- `GET /api/environments/:id` - Get environment by ID
- `POST /api/projects/:id/environments` - Create environment
- `PUT /api/environments/:id` - Update environment
- `DELETE /api/environments/:id` - Delete environment

### Feature Flags
- `GET /api/projects/:id/flags` - Get flags by project
- `GET /api/flags/:id` - Get flag by ID
- `POST /api/projects/:id/flags` - Create flag
- `PUT /api/flags/:id` - Update flag
- `DELETE /api/flags/:id` - Delete flag
- `PATCH /api/flags/:id/environments/:envId/toggle` - Toggle flag

### Rules
- `GET /api/flags/:id/environments/:envId/rules` - Get rules by flag
- `GET /api/rules/:id` - Get rule by ID
- `POST /api/flags/:id/environments/:envId/rules` - Create rule
- `PUT /api/rules/:id` - Update rule
- `DELETE /api/rules/:id` - Delete rule

## Authentication Flow

1. User logs in or registers
2. JWT token is stored in localStorage
3. Token is automatically added to API requests via axios interceptor
4. Protected routes check authentication status
5. On 401 errors, user is automatically logged out and redirected to login

## State Management

The application uses React Context API for state management:

- **AuthContext** - Manages authentication state, user data, and auth methods
- Context is provided at the root level in `App.jsx`
- Custom `useAuth` hook provides easy access to auth context

## Routing

- `/login` - Login page (public)
- `/register` - Registration page (public)
- `/` - Dashboard (protected)
- `/projects` - Projects list (protected)
- `/projects/:id` - Project detail (protected)

## Technologies Used

- **React 19** - UI library
- **React Router DOM** - Routing
- **Axios** - HTTP client
- **Context API** - State management
- **Vite** - Build tool

## Development

The project uses Vite for fast development and building. The development server includes:

- Hot Module Replacement (HMR)
- Fast refresh
- Optimized builds

## License

MIT
