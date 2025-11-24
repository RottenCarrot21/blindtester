# Vue 3 Application

A modern Vue 3 application built with Vite, TypeScript, Vuetify 3, Pinia, and Vue Router.

## Features

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **TypeScript** - Type-safe development
- **Vuetify 3** - Material Design 3 component framework
- **Pinia** - State management
- **Vue Router** - Official routing solution
- **ESLint** - Code linting
- **Prettier** - Code formatting

## Application Structure

The application consists of four main sections accessible through a step-by-step workflow:

1. **Upload** - File upload functionality
2. **Questionnaire** - Form-based data collection
3. **Blind Test** - Rating and evaluation interface
4. **Results** - Summary and visualization of collected data

## Prerequisites

- Node.js (version 18 or higher recommended)
- npm (comes with Node.js)

## Installation

Install all dependencies:

```bash
npm install
```

## Development

Start the development server with hot-reload:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Code Quality

### Linting

Run ESLint to check and fix code issues:

```bash
npm run lint
```

### Formatting

Format code with Prettier:

```bash
npm run format
```

## Project Structure

```
├── public/              # Static assets
├── src/
│   ├── assets/         # Project assets (images, styles, etc.)
│   ├── components/     # Reusable Vue components
│   ├── plugins/        # Plugin configurations (Vuetify)
│   ├── router/         # Vue Router configuration
│   ├── stores/         # Pinia stores
│   ├── styles/         # Global styles and Vuetify settings
│   ├── views/          # Page components
│   ├── App.vue         # Root component
│   └── main.ts         # Application entry point
├── index.html          # HTML entry point
├── vite.config.ts      # Vite configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Project dependencies and scripts
```

## Environment Variables

Create a `.env` file in the root directory for environment-specific configurations:

```env
VITE_APP_TITLE=Vue Application
VITE_API_BASE_URL=http://localhost:3000
```

Access environment variables in your code:

```typescript
const apiUrl = import.meta.env.VITE_API_BASE_URL
```

## Theming

The application uses Vuetify 3 with Material Design 3 blueprint. Theme configuration can be found in `src/plugins/vuetify.ts`.

To customize colors, modify the theme object:

```typescript
theme: {
  themes: {
    light: {
      colors: {
        primary: '#6750A4',
        secondary: '#625B71',
        // Add more custom colors
      },
    },
  },
}
```

## State Management

Global state is managed using Pinia. The main store is located at `src/stores/app.ts`.

Example usage:

```typescript
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()
appStore.setCurrentStep(2)
```

## Routing

Routes are defined in `src/router/index.ts`. Each route includes metadata for the stepper navigation.

Navigate programmatically:

```typescript
import { useRouter } from 'vue-router'

const router = useRouter()
router.push('/questionnaire')
```

## Contributing

1. Follow the existing code style
2. Run linting and formatting before committing
3. Write descriptive commit messages
4. Test your changes thoroughly

## License

MIT
