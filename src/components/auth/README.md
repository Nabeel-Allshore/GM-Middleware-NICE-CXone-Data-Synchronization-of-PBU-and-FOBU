# Auth Components

This directory contains reusable authentication-related components to avoid code duplication across login, forgot password, and other auth pages.

## Components

### AuthLayout
- **Purpose**: Provides the outer container with animated background and responsive grid layout
- **Usage**: Wraps all authentication pages
- **Features**: Blue gradient background, shimmer animation, responsive grid

### AuthCard  
- **Purpose**: Main content card wrapper with consistent spacing and structure
- **Props**:
  - `title` (string): Main heading text
  - `subtitle` (string): Subtitle/description text
  - `children` (ReactNode): Form content to render
  - `showLogo` (boolean, default: true): Whether to show GM logo
  - `showCopyright` (boolean, default: true): Whether to show copyright section
  - `copyrightAnimationDelay` (string, default: '0.5s'): Animation delay for copyright

### LogoSection
- **Purpose**: Displays the GM logo with consistent styling
- **Features**: Fixed width (80px), hover animations

### CopyrightSection
- **Purpose**: NICE branding and copyright information
- **Props**:
  - `animationDelay` (string, default: '0.5s'): Animation delay timing
- **Features**: NICE logo, copyright text with link

## Usage Example

```jsx
import { AuthLayout, AuthCard } from '../../components/auth';

const LoginForm = () => {
  return (
    <AuthLayout>
      <AuthCard
        title="Welcome Back"
        subtitle="Sign in to your account"
        copyrightAnimationDelay="0.7s"
      >
        {/* Your form content here */}
      </AuthCard>
    </AuthLayout>
  );
};
```

## Benefits

1. **DRY Principle**: No code duplication between auth pages
2. **Consistent UI**: Same styling and animations across all auth pages
3. **Maintainability**: Changes to layout/branding only need to be made in one place
4. **Flexibility**: Props allow customization while maintaining consistency
5. **Performance**: Shared components reduce bundle size
