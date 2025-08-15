# Login Screen App

A sample React Native application demonstrating authentication best practices with a clean, modern login screen implementation.

## Features

- **Clean Login UI**: Modern, accessible login screen with form validation
- **Form Validation**: Real-time email and password validation with user feedback
- **State Management**: Proper React state management with hooks
- **TypeScript**: Full TypeScript support for type safety
- **Responsive Design**: Adapts to different screen sizes and orientations
- **Error Handling**: Comprehensive error handling and user feedback
- **Security Best Practices**: Secure password input with visibility toggle
- **Accessibility**: Full accessibility support with proper ARIA labels
- **Navigation Ready**: Prepared for React Navigation integration

## Architecture

This application follows React Native best practices as observed in enterprise applications:

### Directory Structure
```
LoginScreenApp/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button/          # Custom button component
│   │   ├── Input/           # Text input with validation
│   │   └── LoadingSpinner/  # Loading indicator
│   ├── screens/             # Screen components
│   │   └── LoginScreen/     # Main login screen
│   ├── hooks/               # Custom React hooks
│   │   └── useAuth.ts       # Authentication logic
│   ├── utils/               # Utility functions
│   │   └── validation.ts    # Form validation helpers
│   ├── types/               # TypeScript type definitions
│   │   └── auth.ts          # Authentication types
│   └── styles/              # Global styles and themes
│       └── theme.ts         # Design system constants
├── assets/                  # Static assets (images, fonts)
├── App.tsx                  # Root application component
└── package.json            # Dependencies and scripts
```

### Key Patterns

1. **Component Composition**: Reusable, composable components with clear interfaces
2. **Custom Hooks**: Business logic separated into custom hooks for reusability
3. **TypeScript Types**: Strong typing for better development experience
4. **Error Boundaries**: Graceful error handling throughout the application
5. **Theme System**: Centralized design tokens for consistent styling
6. **Form Management**: Controlled components with validation and error states

## Getting Started

### Prerequisites

- Node.js 20.x (LTS)
- React Native development environment set up
- iOS Simulator or Android Emulator

### Installation

1. Navigate to the project directory:
```bash
cd ReactNativeApps/LoginScreenApp
```

2. Install dependencies:
```bash
npm install
```

3. For iOS (macOS only):
```bash
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Component Documentation

### LoginScreen
The main authentication screen with form validation and submission handling.

**Features:**
- Email and password input fields with validation
- Password visibility toggle
- Loading states during authentication
- Error message display
- "Remember Me" and "Forgot Password" options

### Custom Components

#### Input Component
- Controlled text input with validation
- Support for different input types (email, password, text)
- Error state styling and messages
- Accessibility labels

#### Button Component
- Primary and secondary button variants
- Loading state with spinner
- Disabled state handling
- Proper touch feedback

#### LoadingSpinner
- Consistent loading indicator
- Customizable size and color
- Accessibility support

## Authentication Flow

1. **Input Validation**: Real-time validation as user types
2. **Form Submission**: Validates all fields before submission
3. **Loading State**: Shows loading indicator during authentication
4. **Success/Error Handling**: Navigates on success or shows error messages
5. **State Persistence**: Option to remember user credentials

## Best Practices Demonstrated

- **Separation of Concerns**: UI, business logic, and data management are separated
- **Error Handling**: Comprehensive error states and user feedback
- **Accessibility**: Screen reader support and proper focus management
- **Performance**: Optimized re-renders with proper React patterns
- **Security**: Password masking and secure credential handling
- **User Experience**: Smooth animations and feedback
- **Code Quality**: TypeScript, ESLint, and consistent formatting

## Extending the App

This starter provides a solid foundation for building enterprise authentication:

1. **Navigation**: Add React Navigation for multi-screen flows
2. **State Management**: Integrate Redux or Zustand for global state
3. **API Integration**: Connect to real authentication endpoints
4. **Biometric Auth**: Add Face ID/Touch ID support
5. **Social Login**: Integrate OAuth providers
6. **Offline Support**: Add offline authentication capabilities

## Testing

The app includes examples of:
- Unit tests for validation logic
- Component testing with React Native Testing Library
- Integration tests for authentication flows

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Technologies Used

- **React Native**: Mobile app framework
- **TypeScript**: Type-safe JavaScript
- **React Hooks**: Modern React patterns
- **React Native Paper** (optional): Material Design components
- **React Navigation** (recommended): Navigation library
- **Jest**: Testing framework
- **ESLint**: Code linting
- **Prettier**: Code formatting

## License

This project is intended for educational and reference purposes.
