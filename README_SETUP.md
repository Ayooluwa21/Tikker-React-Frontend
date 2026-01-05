# React Application Setup

This React application is configured with React Router, Axios, Tailwind CSS, and a comprehensive folder structure.

## Project Structure

```
src/
├── components/          # Reusable React components (Header, Footer, etc.)
├── pages/              # Page components for routing
├── layouts/            # Layout components (MainLayout, etc.)
├── services/           # API services and utilities (apiClient.js)
├── context/            # React Context for global state (AppContext.jsx)
├── assets/             # Static assets (images, fonts, etc.)
├── App.jsx             # Main App component with Router setup
├── main.jsx            # React entry point
└── index.css           # Global styles with Tailwind CSS
```

## Key Features

### 1. React Router
- Configured with `BrowserRouter`
- Routes: Home page and 404 Not Found page
- Easy to add new routes in `App.jsx`

### 2. Axios Configuration
- Base URL configured via environment variables (`VITE_API_BASE_URL`)
- Request interceptor: Automatically adds Bearer token to headers
- Response interceptor: Handles 401 errors with redirect to login
- Located in `src/services/apiClient.js`

### 3. Tailwind CSS
- **Primary Theme Color: BLUE** (customized color palette)
- Fully configured with PostCSS and Autoprefixer
- Tailwind directives imported in `src/index.css`
- Use `text-primary-*`, `bg-primary-*` classes for blue theme

### 4. Global State Management
- `AppContext` in `src/context/AppContext.jsx`
- Manages: user, loading state, error handling
- Provides: `user`, `setUser`, `loading`, `setLoading`, `error`, `setError`, `clearError`

## Environment Variables

Create a `.env` file in the root directory:

```
VITE_API_BASE_URL=http://localhost:3001/api
```

See `.env.example` for reference.

## Getting Started

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## Usage Examples

### Adding a New Page
1. Create a component in `src/pages/MyPage.jsx`
2. Add a route in `src/App.jsx`:
   ```jsx
   <Route path="/my-page" element={<MyPage />} />
   ```

### Using Axios API Client
```jsx
import apiClient from '../services/apiClient';

const data = await apiClient.get('/endpoint');
```

### Using Global Context
```jsx
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

function MyComponent() {
  const { user, setUser, loading, error } = useContext(AppContext);
  // ...
}
```

### Using Tailwind CSS with Blue Theme
```jsx
<div className="bg-primary-600 text-white p-4 rounded-lg">
  <h1 className="text-2xl font-bold text-primary-700">Title</h1>
  <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded">
    Click me
  </button>
</div>
```

## Available Tailwind Classes

- **Text Colors**: `text-primary-50` to `text-primary-950`
- **Background Colors**: `bg-primary-50` to `bg-primary-950`
- **Border Colors**: `border-primary-50` to `border-primary-950`
- **Hover States**: `hover:bg-primary-600`, `hover:text-primary-700`

## Next Steps

1. Update the `Header` component with your app name
2. Create additional pages in `src/pages/`
3. Add API service methods in `src/services/`
4. Implement authentication context in `AppContext`
5. Create reusable components in `src/components/`
