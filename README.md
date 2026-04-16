# React Advanced Patterns & Edge Cases

A comprehensive React + TypeScript project demonstrating advanced patterns, edge cases, and best practices for senior developers.

<img width="1133" height="916" alt="image" src="https://github.com/user-attachments/assets/a491d1bd-953c-4f83-9bc8-85dd52848e4a" />


## 🎯 What You'll Learn

This project contains **30+ components** and **2,000+ lines** of production-ready code demonstrating:

1. **Props Edge Cases** - Optional props, callbacks, children, complex types, discriminated unions, forward refs
2. **React Hooks** - All hooks with edge cases, custom hooks, performance optimization
3. **Controlled Components** - Complex forms, validation, debouncing, all input types
4. **Conditional Rendering** - Loading, error, empty states, role-based UI
5. **Component Composition** - Compound components, render props, HOCs, slots, children manipulation

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:5173` and toggle between:
- **🛒 E-Commerce Demo** - Complete shopping cart app demonstrating all concepts
- **📚 Individual Examples** - Isolated examples for each pattern with explanations

## 📚 Documentation

- **[PROJECT_GUIDE.md](./PROJECT_GUIDE.md)** - File structure and how to use this project
- **[REACT_PATTERNS_GUIDE.md](./REACT_PATTERNS_GUIDE.md)** - Comprehensive guide with all patterns
- **[src/CHEAT_SHEET.ts](./src/CHEAT_SHEET.ts)** - Quick reference for common patterns

## 🎓 Key Components

### 1. E-Commerce Application (`ECommerceApp.tsx`)
A complete shopping cart demonstrating:
- User authentication with roles (Guest, User, Admin)
- Product catalog with search and filtering
- Shopping cart using `useReducer`
- Custom `useNotifications` hook
- Real-time validation and feedback
- Role-based permissions

### 2. Individual Examples (`AllExamplesDemo.tsx`)
Tabbed interface showing isolated examples:
- Props edge cases with 6+ patterns
- All React hooks with real-world scenarios
- Complete form validation system
- Multiple conditional rendering strategies
- 6+ composition patterns

## 🔥 Key Edge Cases Covered

### Props
✅ Undefined/null handling with optional chaining  
✅ Default values for optional props  
✅ Callback memoization with `useCallback`  
✅ Children as function (render props)  
✅ Discriminated unions with type safety  
✅ Forward refs for DOM access  

### Hooks
✅ Functional state updates (`setState(prev => ...)`)  
✅ Effect cleanup to prevent memory leaks  
✅ Async operations with cancellation flags  
✅ Refs for mutable values (timers, previous values)  
✅ `useMemo` for expensive calculations  
✅ `useReducer` for complex state logic  

### Forms
✅ All input types (text, email, number, checkbox, select, textarea)  
✅ Real-time and debounced validation  
✅ Touch/blur state tracking  
✅ Controlled vs uncontrolled components  
✅ Async form submission  

### Rendering
✅ Loading, error, and empty states  
✅ Role-based permissions  
✅ Nested conditional logic  
✅ Optimistic UI updates  

## 📖 Example Usage

```typescript
// Import any component
import { Button, Card, useLocalStorage, RadioGroup } from './components';

// Props with edge cases
<Button 
  label="Click Me" 
  variant="primary"
  onClick={() => console.log('clicked')}
  onHover={(isHovered) => console.log(isHovered)}
/>

// Custom hook
const [name, setName] = useLocalStorage('user-name', '');

// Compound components
<Tabs defaultTab="tab1">
  <Tabs.List>
    <Tabs.Tab id="tab1">Profile</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panels>
    <Tabs.Panel id="tab1">Content</Tabs.Panel>
  </Tabs.Panels>
</Tabs>
```

## 🎯 For Senior Developers

This project demonstrates:
- ✅ Type-safe props with TypeScript
- ✅ Performance optimization techniques
- ✅ Proper cleanup and memory management
- ✅ Immutable state updates
- ✅ Separation of concerns
- ✅ Testable component architecture
- ✅ Real-world edge case handling
- ✅ Production-ready patterns

## 📁 Project Structure

```
src/
├── components/
│   ├── PropsEdgeCases.tsx          # 6 prop patterns
│   ├── HooksDemo.tsx                # All hooks + custom
│   ├── ControlledAndConditional.tsx # Forms + rendering
│   ├── ComponentComposition.tsx     # 6 composition patterns
│   ├── ECommerceApp.tsx             # Complete demo app
│   └── AllExamplesDemo.tsx          # All examples with tabs
├── types/
│   └── index.ts                     # Shared TypeScript types
└── CHEAT_SHEET.ts                   # Quick reference
```

## 💡 Common Pitfalls Avoided

❌ Mutating state directly → ✅ Immutable updates  
❌ Missing effect cleanup → ✅ Proper cleanup functions  
❌ Stale closures → ✅ Correct dependencies  
❌ Inline object props → ✅ Memoization  
❌ Incorrect form handling → ✅ Controlled components  

## 🧪 Testing Considerations

Components are designed to be testable:
- Pure presentation components
- Logic separated in custom hooks
- Container/Presentational pattern
- Dependency injection via props

## 📊 Stats

- **30+ Components** demonstrating different patterns
- **50+ Edge Cases** covered
- **15+ Patterns** implemented
- **2,000+ Lines** of production code
- **100% TypeScript** with strict mode

## 🎓 Learning Path

1. Start with **Individual Examples** tab
2. Study each pattern in isolation
3. Reference the **Cheat Sheet** while coding
4. Explore the **E-Commerce App** to see integration
5. Read the **Comprehensive Guide** for deep understanding

## 📝 React + TypeScript + Vite

This project uses a modern setup with Vite, HMR, and ESLint.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
