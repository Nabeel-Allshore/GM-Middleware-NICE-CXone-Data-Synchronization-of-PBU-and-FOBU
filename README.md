# GM Middleware Frontend

A modern React application following strict architectural principles with Ant Design 5.0, React Router, and SCSS.

## 🏗️ Architecture

This project follows a strict, scalable architecture with camelCase folder naming:

### Folder Structure

```
src/
├── app.jsx                    # Main entry point - initializes app and calls router
├── router/                    # Routing logic
│   ├── router.jsx             # Main routing configuration
│   ├── publicRoute.jsx        # Routes for unauthenticated users
│   └── privateRoute.jsx       # Routes for authenticated users
├── pages/                     # Page components only
│   ├── loginPage.jsx          # Login page - imports and renders login features
│   └── dashboardPage.jsx      # Dashboard page - imports and renders dashboard features
├── feature/                   # Page-specific components by feature
│   ├── login/
│   │   └── loginForm.jsx      # Login form component
│   └── dashboard/
│       └── dashboardOverview.jsx # Dashboard overview component
├── components/                # Shared and reusable UI components
│   ├── publicLayout.jsx       # Layout for public routes
│   └── privateLayout.jsx      # Layout for private routes
├── hooks/                     # All React hooks including API logic
│   └── useAuthApi.js          # Authentication API hooks
├── utils/                     # Utility files
│   ├── axiosInstance.js       # Axios configuration with interceptors
│   └── helpers.js             # Helper functions using Lodash & Moment
├── context/                   # Global state management
│   ├── authContext.js         # Auth context hook
│   └── authContext.jsx        # Auth provider component
├── theme/                     # Theming logic
│   ├── tokens.js              # Design tokens and color palette
│   ├── themeContext.js        # Theme context hook
│   └── themeProvider.jsx      # Theme provider with light/dark mode
├── config/                    # App-wide configuration
│   └── index.js               # Configuration constants
├── assets/                    # Static assets
└── styles/                    # Global styles and SCSS
    └── main.scss              # Main stylesheet
```

## 🔧 Key Technologies

- **React 19** - Latest React with modern features
- **Vite 7** - Fast build tool and development server
- **Ant Design 5.0** - Professional UI component library
- **React Router v6** - Client-side routing with public/private routes
- **Axios** - HTTP client with token refresh and auto-logout
- **Moment.js** - Date manipulation and formatting
- **Lodash** - Utility functions
- **SCSS** - Enhanced CSS with variables and mixins

## 🚀 Core Features

### Authentication System
- **Token-based authentication** with automatic refresh
- **Auto-logout on token expiration**
- **Protected routes** with proper loading states
- **Login form** with validation using Ant Design

### Theme System
- **Light/Dark mode** toggle with persistence
- **Design tokens** for consistent theming
- **Ant Design integration** with custom theme configuration

### API Layer
- **Axios interceptors** for token injection
- **Automatic token refresh** on 401 responses
- **Custom hooks** for API calls
- **Error handling** with user-friendly messages

### State Management
- **React Context** for global state (NO Redux)
- **Authentication context** for user state
- **Theme context** for UI preferences

## 📋 Architecture Rules

1. **NO unnecessary comments** - Code must be self-explanatory
2. **camelCase folders** - All top-level folders use camelCase naming
3. **Custom hooks for API calls** - All API logic in `hooks/` folder
4. **React Context only** - NO Redux, use Context for global state
5. **Two navigation stacks**:
   - `PublicRoute` - for unauthenticated screens
   - `PrivateRoute` - for authenticated screens
6. **Axios for HTTP** - Token injection and refresh handling
7. **Moment.js for dates** - All date operations
8. **Lodash for utilities** - All utility functions
9. **Theme in separate folder** - All theming logic in `theme/`

## 🛠️ Available Scripts

```bash
# Development server on port 3001
npm run dev
npm start

# Build for production
npm run build

# Lint code
npm run lint

# Preview production build
npm run preview
```

## 🌐 Routes

### Public Routes (Unauthenticated)
- `/login` - Login page

### Private Routes (Authenticated)
- `/dashboard` - Main dashboard
- `/` - Redirects to dashboard

## � Authentication Flow

1. User logs in via login form
2. API returns access token and refresh token
3. Tokens stored in localStorage
4. Axios interceptor injects token in requests
5. On 401 response, automatically refresh token
6. On refresh failure, logout user and redirect to login

## 🎨 Theming

The theme system supports:
- **Light/Dark mode** with toggle
- **Design tokens** for colors, spacing, shadows
- **Ant Design integration** with custom themes
- **Persistent theme** selection

### Theme Structure
```javascript
// Colors with semantic naming
COLORS.primary[500]    // Main primary color
COLORS.secondary[500]  // Main secondary color
COLORS.error[500]      // Error color
COLORS.neutral[500]    // Neutral gray

// Spacing system
SPACING.xs, .sm, .md, .lg, .xl, .xxl

// Shadow system
SHADOWS.sm, .md, .lg, .xl
```

## 📱 Responsive Design

- **Mobile-first** approach
- **Ant Design Grid** system
- **Responsive breakpoints** defined in theme tokens
- **Flexible layouts** for all screen sizes

## 🔧 Configuration

Environment variables:
```bash
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_API_BASE_URL=http://localhost:5000/sync
VITE_APP_NAME=GM Middleware
VITE_ENVIRONMENT=development
```

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - React DOM bindings
- `react-router-dom` - Client-side routing

### UI & Styling
- `antd` - UI component library
- `@ant-design/icons` - Icon library
- `sass` - SCSS preprocessing

### HTTP & Utilities
- `axios` - HTTP client
- `lodash` - Utility functions
- `moment` - Date manipulation

### Development
- `vite` - Build tool
- `@vitejs/plugin-react` - React plugin
- `eslint` - Code linting

## � Best Practices

- **Separation of concerns** - Each folder has a specific purpose
- **Component composition** - Pages only import and render features
- **Custom hooks** - All API logic abstracted into hooks
- **Context for state** - No prop drilling, use context
- **Error boundaries** - Proper error handling throughout
- **Loading states** - User feedback for async operations+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
