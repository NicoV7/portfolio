# TDD Workflow Demonstration

This project demonstrates a comprehensive Test-Driven Development (TDD) workflow using modern React TypeScript tooling.

## TDD Example: Button Component

The `Button` component showcases the TDD approach:

### 1. Red Phase (Write Failing Tests)

First, we wrote comprehensive tests in `src/components/Button.test.tsx`:

- Rendering with correct text
- Handling click events
- Applying variant styles (primary/secondary)
- Disabled state behavior
- Loading state functionality
- Custom className application

### 2. Green Phase (Make Tests Pass)

Then implemented the minimal `Button` component in `src/components/Button.tsx`:

- TypeScript interface defining all props
- Conditional styling based on props
- Event handling logic
- State management for loading/disabled states

### 3. Refactor Phase (Improve Code)

Created utility functions and organized code:

- `src/utils/cn.ts` for className management
- Proper TypeScript types
- Clean component API

## Running Tests

```bash
# Run all unit tests
npm run test

# Run tests in watch mode
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run e2e
```

## Coverage Requirements

The project maintains 90% coverage thresholds:

- Statements: 90%
- Branches: 90%
- Functions: 90%
- Lines: 90%

## Testing Tools

- **Vitest**: Fast unit test runner
- **React Testing Library**: Component testing utilities
- **Playwright**: E2E testing framework
- **MSW**: API mocking for tests
- **Jest-DOM**: Additional matchers

## Best Practices Demonstrated

1. **Write tests first** - Define expected behavior before implementation
2. **Keep tests simple** - One assertion per test when possible
3. **Use descriptive test names** - Clear intent and expected outcome
4. **Test behavior, not implementation** - Focus on user-facing functionality
5. **Maintain high coverage** - Automated thresholds ensure comprehensive testing
