# Contributing to Login Screen App

Thank you for your interest in contributing to this React Native sample application! This document provides guidelines and information for contributors.

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 20.x (LTS)
- npm or yarn
- React Native development environment
- iOS Simulator (macOS) or Android Emulator

### Development Setup

1. Clone the repository and navigate to the project:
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

## Project Structure

```
LoginScreenApp/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── Button/
│   │   ├── Input/
│   │   └── LoadingSpinner/
│   ├── screens/          # Screen components
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript definitions
│   └── styles/           # Theme and styling
├── __tests__/            # Test files
└── ...config files
```

## Development Guidelines

### Code Style

We use ESLint and Prettier to maintain consistent code style:

```bash
# Lint code
npm run lint

# Format code
npx prettier --write .
```

### TypeScript

- All new code should be written in TypeScript
- Provide proper type definitions for props and functions
- Use interfaces over types when possible
- Avoid `any` type unless absolutely necessary

### Component Guidelines

1. **File Structure**: Each component should have its own directory with:
   - `ComponentName.tsx` - Main component file
   - `index.ts` - Export file
   - `ComponentName.test.tsx` - Test file (if applicable)

2. **Props Interface**: Define a clear props interface:
```typescript
export interface ComponentProps {
  /**
   * Description of the prop
   */
  propName: string;
  
  /**
   * Optional prop with default
   */
  optionalProp?: boolean;
}
```

3. **Accessibility**: All components should include proper accessibility attributes:
   - `accessibilityLabel`
   - `accessibilityRole`
   - `accessibilityState`
   - `testID` for testing

### Styling Guidelines

1. Use the centralized theme system (`src/styles/theme.ts`)
2. Follow the existing color palette and spacing scale
3. Use StyleSheet.create() for component styles
4. Keep styles close to components they style

### Testing

We use Jest and React Native Testing Library:

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

#### Testing Guidelines:

1. **Component Tests**: Test component rendering, props, and user interactions
2. **Utility Tests**: Test pure functions and validation logic
3. **Integration Tests**: Test complete user flows
4. **Accessibility Tests**: Ensure components work with screen readers

Example test structure:
```typescript
describe('ComponentName', () => {
  beforeEach(() => {
    // Setup
  });

  it('should render correctly', () => {
    // Test rendering
  });

  it('should handle user interaction', () => {
    // Test interactions
  });
});
```

## Contributing Process

### 1. Code Changes

1. Create a new branch for your feature/fix:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes following the guidelines above

3. Write or update tests for your changes

4. Ensure all tests pass:
```bash
npm test
```

5. Lint and format your code:
```bash
npm run lint
npx prettier --write .
```

### 2. Documentation

- Update relevant documentation for any API changes
- Add JSDoc comments for new functions and components
- Update README.md if adding new features

### 3. Pull Request

When submitting a pull request:

1. Provide a clear title and description
2. Reference any related issues
3. Include screenshots for UI changes
4. Ensure all checks pass

## Common Patterns

### Form Validation

Use the validation utilities in `src/utils/validation.ts`:

```typescript
import { validateEmail, validatePassword } from '../utils/validation';

const emailResult = validateEmail(emailValue);
if (!emailResult.isValid) {
  setEmailError(emailResult.error);
}
```

### State Management

Use React hooks for component state:

```typescript
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);
```

### Error Handling

Provide user-friendly error messages:

```typescript
try {
  await someAsyncOperation();
} catch (error) {
  const message = error instanceof Error ? error.message : 'Something went wrong';
  setError(message);
}
```

## Performance Guidelines

1. Use `useCallback` for event handlers
2. Use `useMemo` for expensive calculations
3. Avoid inline styles and functions in render
4. Use proper keys for list items

## Security Guidelines

1. Validate all user inputs
2. Sanitize data before processing
3. Use secure storage for sensitive data
4. Never log sensitive information

## Questions or Issues?

If you have questions or run into issues:

1. Check existing documentation
2. Search through existing issues
3. Create a new issue with detailed information

Thank you for contributing to make this sample app better!
