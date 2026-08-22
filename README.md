# VELORA Skincare Frontend

A modern, premium skincare ecommerce frontend built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- Premium, minimal, elegant design
- Responsive layout for all devices
- Product catalog with filtering and search
- Shopping cart functionality
- User authentication (login/register)
- Product detail pages with reviews
- Checkout process
- Wishlist functionality
- Protected routes for authenticated users

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hook Form** - Form management
- **Lucide React** - Icon library

## Requirements

- Node.js v18 or higher
- npm v9 or higher

## Installation

1. Clone the repository:
```bash
cd velora-skincare-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

## Running the Application

Development mode:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
velora-skincare-frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # React context (Auth)
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Layout components
│   ├── pages/           # Page components
│   ├── services/        # API service layer
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component with routing
│   ├── main.tsx         # Application entry point
│   └── index.css        # Global styles
├── public/              # Static assets
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.ts       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Design System

### Colors
- **Ivory** - Primary background and accent colors
- **Taupe** - Secondary neutral tones
- **Charcoal** - Text and UI elements
- **Gold** - Accent and call-to-action elements

### Typography
- **Playfair Display** - Headings (serif)
- **Inter** - Body text (sans-serif)

## API Integration

The frontend communicates with the backend API via the services in `src/services/`. All API calls include authentication tokens automatically when the user is logged in.

### API Endpoints Used

- Authentication: `/api/auth/*`
- Products: `/api/products/*`
- Categories: `/api/categories/*`
- Cart: `/api/cart/*`
- Orders: `/api/orders/*`
- Reviews: `/api/reviews/*`
- Wishlist: `/api/wishlist/*`
- Users: `/api/users/*`

## Authentication

The application uses JWT tokens for authentication. Tokens are stored in localStorage and automatically included in API requests via an Axios interceptor.

### Protected Routes

Routes that require authentication:
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/account` - User account
- `/orders` - Order history

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Create a new account on [Vercel](https://vercel.com)
3. Import your repository
4. Configure environment variables:
   - `VITE_API_URL`: Your backend API URL
5. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Create a new account on [Netlify](https://netlify.com)
3. Import your repository
4. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add environment variables
6. Deploy!

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC
