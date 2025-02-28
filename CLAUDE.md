# MEMOAIZE - DEVELOPMENT GUIDE

## Build Commands
- `npm start` - Start the application in dev mode
- `npm run package` - Package the app
- `npm run make` - Build distributable
- `npm run lint` - Run ESLint

## Code Style

### Imports & Structure
- React imports first, then third-party libraries, then local imports
- Group imports by category with a blank line between groups
- Use relative imports from `src` when possible

### Typescript
- Use explicit types for all parameters and return values
- Use interfaces over types for object definitions
- Prefix interfaces with descriptive names (e.g., `PromptTemplateInterface`)
- Use `React.FC<Props>` for functional components

### Component Structure
- One component per file when possible
- Use hooks for state management
- Prefer destructuring for props
- Use Chakra UI components for consistent styling

### Error Handling
- Use try/catch blocks for async operations
- Log errors with appropriate context
- Provide meaningful user feedback on errors

### Naming Conventions
- PascalCase for components and interfaces
- camelCase for variables, functions, and instances
- Use descriptive names that indicate purpose