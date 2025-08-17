# Dekamond Assessment - Authentication App

A production-quality Next.js authentication application with Iranian phone validation and dark mode support.

## 🚀 Features

- **Authentication Flow**: Login with Iranian phone number validation (11 digits starting with `09`)
- **Random User Integration**: Fetches user data from RandomUser.me API
- **Dark Mode**: System preference detection with manual toggle persistence
- **Type Safety**: Strict TypeScript with comprehensive type definitions
- **Form Validation**: Schema-based validation with react-hook-form + zod
- **Responsive Design**: Mobile-first approach with SCSS Modules
- **Accessibility**: ARIA labels, focus management, and screen reader support
- **Routing Guards**: Client-side and middleware-based route protection

## 🛠 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: SCSS Modules with CSS custom properties
- **Forms**: React Hook Form + Zod validation
- **State Management**: Context API with custom hooks
- **UI Components**: Custom components with forwardRef
- **Authentication**: localStorage + non-HttpOnly cookies

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Home page (redirects based on auth)
│   ├── globals.scss         # Global styles and CSS variables
│   ├── auth/
│   │   ├── page.tsx         # Login page
│   │   ├── auth.module.scss # Auth page styles
│   │   └── auth.schema.ts   # Zod validation schema
│   └── dashboard/
│       ├── page.tsx         # Dashboard page
│       └── dashboard.module.scss
├── components/
│   ├── ui/
│   │   ├── Input/           # Reusable input component
│   │   └── Button/          # Reusable button component
│   └── ThemeToggle/         # Dark mode toggle
├── lib/
│   ├── api/
│   │   └── random-user.ts   # API wrapper with error handling
│   ├── auth/
│   │   ├── AuthContext.tsx  # Auth context provider
│   │   ├── storage.ts       # localStorage utilities
│   │   └── useAuthGuard.ts  # Route protection hooks
│   └── utils/
│       └── types.ts         # TypeScript type definitions
└── styles/
    ├── variables.scss       # Design tokens
    └── mixins.scss          # Reusable SCSS mixins
middleware.ts                # Server-side route protection
```

## 🎯 Architecture Decisions

### Authentication Strategy

- **Client-side**: Context API for state management with localStorage persistence
- **Server-side**: Middleware checks non-HttpOnly cookies for routing (UX sugar, not security)
- **Guards**: Custom hooks for different protection scenarios

### Form Validation

- **Schema-first**: Zod schemas define validation rules outside components
- **Iranian Phone**: Custom regex pattern `/^09\d{9}$/` with user-friendly error messages
- **Accessibility**: `aria-invalid`, `aria-describedby`, and focus management

### Styling Architecture

- **CSS Custom Properties**: Theme variables for light/dark mode switching
- **SCSS Modules**: Component-scoped styles with design system integration
- **Mobile-first**: Responsive breakpoints using mixins
- **Design Tokens**: Centralized spacing, colors, and typography scales

### Type Safety

- **Strict TypeScript**: No `any` types, comprehensive interfaces
- **API Mapping**: External API types mapped to internal User model
- **Generic Utilities**: Reusable utility types for common patterns

## 🚦 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Usage

1. **Visit `/auth`**: Enter an 11-digit Iranian phone number starting with `09`
2. **Submit Form**: App fetches a random user profile and authenticates
3. **Dashboard**: View user information and access logout functionality
4. **Theme Toggle**: Click the theme button in the header to toggle dark mode

### Authentication Flow

1. User enters Iranian phone number
2. Client validates format using Zod schema
3. App calls RandomUser.me API to fetch profile
4. User data + phone stored in localStorage
5. Auth cookie set for middleware routing
6. Redirect to dashboard with user context

## 🎨 Design System

### Color Palette

- **Primary**: Purple gradient (`#6f42c1` → `#9a7ff0`)
- **Semantic Colors**: Success, danger, warning, info
- **Theme Support**: Automatic dark mode with `prefers-color-scheme`

### Typography

- **Font**: Geist Sans with fallback system fonts
- **Scale**: 6-step scale from xs to 3xl
- **Weights**: Normal, medium, semibold, bold

### Spacing

- **Scale**: 8-step scale from 4px to 64px
- **Consistent**: All components use design tokens
- **Responsive**: Larger spacing on bigger screens

## 🔒 Security Notes

- **Client-side Only**: This is a demo app, not production-ready security
- **Cookie**: Non-HttpOnly for middleware access (routing sugar only)
- **localStorage**: Used for data persistence across sessions
- **No Backend**: Authentication state is entirely client-side

## 🧪 Testing the App

### Valid Phone Numbers

- `09123456789` ✅
- `09981234567` ✅
- `09351234567` ✅

### Invalid Examples

- `091234567` ❌ (too short)
- `081234567890` ❌ (doesn't start with 09)
- `091234567890` ❌ (too long)

## 🎯 Acceptance Criteria Verified

✅ **Phone Validation**: Zod schema validates Iranian format without inline regex  
✅ **API Integration**: Fetches and maps RandomUser.me data to internal User type  
✅ **Authentication Flow**: Login → API call → localStorage → redirect  
✅ **Session Persistence**: Page refresh maintains authentication state  
✅ **Theme Persistence**: Dark mode choice persists across sessions  
✅ **Middleware Routing**: Direct navigation to protected routes redirects appropriately  
✅ **Accessibility**: Proper labels, ARIA attributes, and focus management  
✅ **Type Safety**: Strict TypeScript with no any types  
✅ **Component Architecture**: forwardRef, SCSS modules, clean separation

## 📝 Notes

- **Hydration**: `suppressHydrationWarning` used for theme to prevent mismatch
- **RTL Support**: Phone input forced LTR for consistency
- **Error Handling**: Comprehensive error states with user-friendly messages
- **Performance**: Lazy loading and optimized re-renders with React.memo patterns
