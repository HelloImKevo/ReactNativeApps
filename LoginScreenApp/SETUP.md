# Login Screen App - Setup Guide

This guide will help you set up and run the Login Screen App sample project.

## Quick Start

For the fastest setup, you can use the React Native CLI to create a new project and then copy the source files:

### Option 1: Using React Native CLI (Recommended)

1. **Create a new React Native project:**
```bash
cd ReactNativeApps
npx @react-native-community/cli@latest init LoginScreenApp --version latest
cd LoginScreenApp
```

2. **Replace the generated files with our sample files:**
   - Copy `src/` directory and all its contents
   - Replace `App.tsx` with our version
   - Update `package.json` with additional dependencies
   - Copy configuration files (`.eslintrc.js`, `tsconfig.json`, etc.)

3. **Install additional dependencies:**
```bash
npm install react-native-safe-area-context react-native-vector-icons
npm install --save-dev @testing-library/react-native @types/jest
```

4. **For iOS (macOS only):**
```bash
cd ios && pod install && cd ..
```

5. **Run the app:**
```bash
# Start Metro
npm start

# Run on iOS
npm run ios

# Run on Android  
npm run android
```

### Option 2: Manual Setup

If you prefer to set up the project manually:

1. **Copy all project files to your desired location**

2. **Install dependencies:**
```bash
npm install
```

3. **For iOS (macOS only):**
```bash
cd ios && pod install && cd ..
```

4. **Initialize React Native if needed:**
```bash
npx @react-native-community/cli@latest init . --skip-install
```

## Project Features

This sample app demonstrates:

### 🔐 Authentication Flow
- Email and password validation
- Real-time form validation
- Loading states and error handling
- Demo account functionality

### 🎨 UI Components
- **Custom Button**: Multiple variants, loading states, accessibility
- **Custom Input**: Validation, error states, password toggle
- **Loading Spinner**: Consistent loading indicators

### 🧪 Testing
- Component testing with React Native Testing Library
- Validation utility tests
- Accessibility testing patterns

### 📱 React Native Best Practices
- TypeScript integration
- Custom hooks for business logic
- Centralized theme system
- Proper error boundaries
- Accessibility support

## Demo Credentials

For testing the app, use these demo credentials:

- **Email**: `demo@example.com`
- **Password**: `password123`

Or tap the "Use Demo Account" button to auto-fill the form.

## File Structure

```
LoginScreenApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/
│   │   ├── Input/
│   │   └── LoadingSpinner/
│   ├── screens/             # Screen components
│   │   └── LoginScreen/
│   ├── hooks/               # Custom React hooks
│   │   └── useAuth.ts
│   ├── utils/               # Utility functions
│   │   └── validation.ts
│   ├── types/               # TypeScript definitions
│   │   └── auth.ts
│   └── styles/              # Theme and styling
│       └── theme.ts
├── __tests__/               # Test files
├── App.tsx                  # Root component
└── index.js                 # App entry point
```

## Key Components

### LoginScreen
- Complete authentication UI
- Form validation and error handling
- Loading states and success feedback
- Responsive design

### useAuth Hook
- Authentication state management
- Form validation logic
- Mock authentication service
- Error handling

### Theme System
- Centralized design tokens
- Color palette and typography
- Spacing and layout constants
- Reusable style mixins

## Development Workflow

1. **Start Metro bundler:**
```bash
npm start
```

2. **Run on iOS Simulator:**
```bash
npm run ios
```

3. **Run on Android Emulator:**
```bash
npm run android
```

4. **Run tests:**
```bash
npm test
```

5. **Type checking:**
```bash
npm run type-check
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues:**
```bash
npm start -- --reset-cache
```

2. **iOS build fails:**
```bash
cd ios && pod install && cd ..
```

3. **Android build fails:**
   - Open Android Studio
   - File > Sync Project with Gradle Files
   - Ensure correct SDK versions

4. **TypeScript errors:**
```bash
npm run type-check
```

### Environment Setup

Make sure you have the complete React Native development environment set up:

- **Node.js**: 20.x LTS
- **Watchman**: For file watching (macOS)
- **Xcode**: Latest version (iOS development)
- **Android Studio**: With SDK Platform 34/35
- **JDK**: Version 17

For detailed setup instructions, see the main ReactNativeApps README.

## Next Steps

This login screen can be extended with:

1. **Navigation**: Add React Navigation for multi-screen flows
2. **State Management**: Integrate Redux or Zustand
3. **API Integration**: Connect to real authentication endpoints
4. **Biometric Auth**: Add Face ID/Touch ID support
5. **Social Login**: Integrate OAuth providers
6. **Forgot Password**: Add password reset flow
7. **Sign Up**: Add user registration

## Learning Resources

- [React Native Documentation](https://reactnavigation.org/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript with React Native](https://reactnative.dev/docs/typescript)
- [Testing React Native](https://callstack.github.io/react-native-testing-library/)
- [Accessibility in React Native](https://reactnative.dev/docs/accessibility)

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review the React Native documentation
3. Check existing issues in the repository
4. Create a new issue with detailed information
